import { spawn } from "node:child_process";
import { mkdir, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9333;
const BASE = "http://localhost:3000";
const OUT = path.join(process.cwd(), "qa");

const routes = [
  "/",
  "/work",
  "/work/relay",
  "/work/kiln-and-co",
  "/work/meridian",
  "/work/field-notes",
  "/studio",
  "/services",
  "/contact",
  "/imprint",
  "/privacy",
  "/this-page-does-not-exist",
];

const widths = [
  { width: 1440, height: 900, label: "desktop" },
  { width: 1024, height: 768, label: "laptop" },
  { width: 768, height: 1024, label: "tablet" },
  { width: 390, height: 844, label: "mobile" },
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

class CDP {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    this.events = new Map();
    ws.addEventListener("message", (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id) {
        const entry = this.pending.get(msg.id);
        if (!entry) return;
        this.pending.delete(msg.id);
        if (msg.error) entry.reject(new Error(JSON.stringify(msg.error)));
        else entry.resolve(msg.result);
        return;
      }
      const handlers = this.events.get(msg.method) ?? [];
      for (const handler of handlers) handler(msg.params);
    });
  }

  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  on(method, handler) {
    const handlers = this.events.get(method) ?? [];
    handlers.push(handler);
    this.events.set(method, handlers);
  }

  waitFor(method, timeout = 15000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(
        () => reject(new Error(`Timeout waiting for ${method}`)),
        timeout,
      );
      this.on(method, (params) => {
        clearTimeout(timer);
        resolve(params);
      });
    });
  }
}

async function waitForChrome() {
  for (let i = 0; i < 80; i += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      if (response.ok) return;
    } catch {
      // not up yet
    }
    await sleep(250);
  }
  throw new Error("Chrome did not start");
}

async function main() {
  await mkdir(OUT, { recursive: true });
  const profile = path.join(os.tmpdir(), `em-audit-${Date.now()}`);
  const chrome = spawn(
    CHROME,
    [
      "--headless=new",
      `--remote-debugging-port=${PORT}`,
      `--user-data-dir=${profile}`,
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-color-profile=srgb",
      "--disable-background-timer-throttling",
      "--disable-renderer-backgrounding",
      "--disable-features=Translate",
      "about:blank",
    ],
    { stdio: "ignore" },
  );

  try {
    await waitForChrome();
    const target = await (
      await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, {
        method: "PUT",
      })
    ).json();

    const ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      ws.addEventListener("open", resolve, { once: true });
      ws.addEventListener("error", reject, { once: true });
    });

    const cdp = new CDP(ws);
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Network.enable");
    await cdp.send("Log.enable");

    const results = [];
    let consoleErrors = [];
    let pageErrors = [];
    let failedRequests = [];

    cdp.on("Runtime.consoleAPICalled", (params) => {
      if (params.type !== "error" && params.type !== "warning") return;
      const text = params.args
        .map((arg) => arg.value ?? arg.description ?? arg.type)
        .join(" ");
      consoleErrors.push(text);
    });
    cdp.on("Runtime.exceptionThrown", (params) => {
      pageErrors.push(
        params.exceptionDetails.exception?.description ??
          params.exceptionDetails.text,
      );
    });
    cdp.on("Network.loadingFailed", (params) => {
      if (!params.canceled) failedRequests.push(params.errorText);
    });

    const evaluate = async (expression) => {
      const { result } = await cdp.send("Runtime.evaluate", {
        expression,
        returnByValue: true,
        awaitPromise: true,
      });
      return result.value;
    };

    const resetDiagnostics = () => {
      consoleErrors = [];
      pageErrors = [];
      failedRequests = [];
    };

    const navigate = async (url) => {
      const loaded = cdp.waitFor("Page.loadEventFired");
      await cdp.send("Page.navigate", { url });
      await loaded;
      await sleep(450);
      await evaluate(
        `document.fonts ? document.fonts.ready.then(() => true) : true`,
      );
    };

    const scrollThrough = async () => {
      const height = await evaluate("document.documentElement.scrollHeight");
      const step = 640;
      for (let y = 0; y < Math.min(height, 26000); y += step) {
        await evaluate(`window.scrollTo(0, ${y})`);
        await sleep(140);
      }
      await evaluate("window.scrollTo(0, 0)");
      await sleep(700);
    };

    const measure = async (route, width, height) => {
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width,
        height,
        deviceScaleFactor: 1,
        mobile: width < 768,
      });
      resetDiagnostics();
      await navigate(`${BASE}${route}`);
      await scrollThrough();

      const data = await evaluate(`(() => {
        const seen = [];
        const all = Array.from(document.querySelectorAll("body *"));
        for (const el of all) {
          const style = getComputedStyle(el);
          if (style.display === "none" || style.visibility === "hidden") continue;
          if (el.closest("[aria-hidden='true']")) continue;
          if (el.closest("#website")) continue;
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) continue;
          if (rect.right > window.innerWidth + 1.5 || rect.left < -1.5) {
            const tag = el.tagName.toLowerCase();
            const cls = (el.className && typeof el.className === "string")
              ? "." + el.className.trim().split(/\\s+/).slice(0, 4).join(".")
              : "";
            seen.push({ el: tag + cls, left: Math.round(rect.left), right: Math.round(rect.right), width: Math.round(rect.width) });
            if (seen.length >= 12) break;
          }
        }
        const style = getComputedStyle(document.querySelector("h1") || document.body);
        const headings = Array.from(document.querySelectorAll("h1")).map((h) => h.innerText.trim().replace(/\\s+/g, " "));
        const links = Array.from(document.querySelectorAll("a[href]")).map((a) => a.getAttribute("href"));
        const smallTargets = [];
        if (window.innerWidth < 500) {
          for (const el of document.querySelectorAll("a, button, input, select, textarea")) {
            if (el.closest("#website")) continue;
            const rect = el.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) continue;
            if (rect.width < 24 || rect.height < 24) {
              smallTargets.push(el.tagName.toLowerCase() + " " + (el.innerText || el.getAttribute("aria-label") || "").trim().slice(0, 40) + " " + Math.round(rect.width) + "x" + Math.round(rect.height));
            }
          }
        }
        return {
          title: document.title,
          description: document.querySelector('meta[name="description"]')?.content ?? null,
          h1Count: headings.length,
          h1: headings,
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
          bodyScrollWidth: document.body.scrollWidth,
          fonts: document.fonts?.status ?? "unknown",
          h1Font: style.fontFamily,
          h1Size: style.fontSize,
          overflow: seen,
          internalLinks: linkify(links),
          smallTargets,
          imageCount: document.querySelectorAll("img").length,
          imagesWithoutAlt: Array.from(document.querySelectorAll("img")).filter((img) => !img.alt).length,
          dialogOpen: !!document.querySelector("dialog[open]"),
        };
        function linkify(list) {
          return Array.from(new Set(list.filter((href) => href && !href.startsWith("mailto:") && !href.startsWith("http"))));
        }
      })()`);

      const screenshot = await cdp.send("Page.captureScreenshot", {
        format: "png",
        captureBeyondViewport: true,
      });
      const name = `${width}-${route.replaceAll("/", "_") || "home"}.png`;
      await writeFile(
        path.join(OUT, name),
        Buffer.from(screenshot.data, "base64"),
      );

      const entry = {
        route,
        width,
        height,
        ...data,
        consoleErrors: [...new Set(consoleErrors)],
        pageErrors: [...new Set(pageErrors)],
        failedRequests: [...new Set(failedRequests)],
        status:
          route === "/this-page-does-not-exist" ? "expected 404" : undefined,
      };
      results.push(entry);
      console.log(
        `${width} ${route} — h1:${entry.h1Count} overflow:${entry.overflow.length} console:${entry.consoleErrors.length} errors:${entry.pageErrors.length} scroll:${entry.scrollWidth}/${entry.clientWidth}`,
      );
    };

    const matrix =
      process.argv[2] === "quick"
        ? widths.filter((w) => w.label === "desktop" || w.label === "mobile")
        : widths;

    for (const { width, height } of matrix) {
      for (const route of routes) {
        await measure(route, width, height);
      }
    }

    // Interaction checks at mobile width.
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 390,
      height: 844,
      deviceScaleFactor: 1,
      mobile: true,
    });
    await navigate(`${BASE}/`);
    await evaluate(
      `document.querySelector('button[aria-controls="site-menu"]').click()`,
    );
    await sleep(700);
    const menuOpen = await evaluate(`(() => {
      const dialog = document.querySelector("dialog");
      const first = dialog?.querySelector("a");
      return {
        open: dialog?.open ?? false,
        bodyOverflow: getComputedStyle(document.body).overflow,
        htmlOverflow: getComputedStyle(document.documentElement).overflow,
        expanded: document.querySelector('button[aria-controls="site-menu"]')?.getAttribute("aria-expanded"),
        firstLinkVisible: first ? first.getBoundingClientRect().height > 0 : false,
        dialogWidth: dialog?.getBoundingClientRect().width,
        viewport: window.innerWidth,
      };
    })()`);
    await cdp.send("Input.dispatchKeyEvent", {
      type: "keyDown",
      key: "Escape",
      code: "Escape",
      windowsVirtualKeyCode: 27,
    });
    await cdp.send("Input.dispatchKeyEvent", {
      type: "keyUp",
      key: "Escape",
      code: "Escape",
      windowsVirtualKeyCode: 27,
    });
    await sleep(500);
    const menuClosed = await evaluate(`(() => ({
      open: document.querySelector("dialog")?.open ?? false,
      expanded: document.querySelector('button[aria-controls="site-menu"]')?.getAttribute("aria-expanded"),
      bodyOverflow: getComputedStyle(document.body).overflow,
      htmlOverflow: getComputedStyle(document.documentElement).overflow,
    }))()`);

    // Reduced-motion check: content must be visible without animation.
    await cdp.send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: "reduce" }],
    });
    await navigate(`${BASE}/`);
    await sleep(300);
    const reduced = await evaluate(`(() => {
      const h1 = document.querySelector("h1");
      const span = h1?.querySelector("span span span") || h1?.querySelector("span span");
      return {
        h1Opacity: h1 ? getComputedStyle(h1).opacity : null,
        lineOpacity: span ? getComputedStyle(span).opacity : null,
        lineTransform: span ? getComputedStyle(span).transform : null,
      };
    })()`);
    await cdp.send("Emulation.setEmulatedMedia", { features: [] });

    // API contract.
    const api = {};
    const post = async (body) => {
      const response = await fetch(`${BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      return { status: response.status, body: await response.json() };
    };
    api.invalid = await post({ name: "A", email: "nope", message: "short" });
    api.valid = await post({
      name: "QA Runner",
      email: "qa@example.com",
      message: "This is an automated check of the contact endpoint.",
      projectType: "A new website",
      budget: "€10k–25k",
    });
    api.honeypot = await post({
      name: "Bot Name",
      email: "bot@example.com",
      message: "This should be accepted silently and never delivered.",
      website: "https://spam.example",
    });

    // Internal status codes.
    const pages = {};
    for (const route of routes) {
      const response = await fetch(`${BASE}${route}`, { redirect: "manual" });
      pages[route] = response.status;
    }

    const report = {
      generatedAt: new Date().toISOString(),
      base: BASE,
      results,
      interactions: { menuOpen, menuClosed, reduced, api, pages },
    };

    await writeFile(
      path.join(OUT, "report.json"),
      JSON.stringify(report, null, 2),
    );

    console.log("\nINTERACTIONS");
    console.log(JSON.stringify(report.interactions, null, 2));

    ws.close();
  } finally {
    chrome.kill();
    await sleep(500);
    await rm(profile, { recursive: true, force: true }).catch(() => {});
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
