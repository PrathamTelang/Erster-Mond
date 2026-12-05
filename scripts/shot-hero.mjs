import { spawn } from "node:child_process";
import { mkdir, rm } from "node:fs/promises";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9334;
const BASE = "http://localhost:3010";
const OUT = path.join(process.cwd(), "qa-hero");

const widths = [
  { width: 1440, height: 960, label: "desktop" },
  { width: 390, height: 844, label: "mobile" },
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

class CDP {
  constructor(ws) {
    this.ws = ws; this.id = 0; this.pending = new Map();
    ws.addEventListener("message", (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id) { const entry = this.pending.get(msg.id); if (!entry) return; this.pending.delete(msg.id); msg.error ? entry.reject(new Error(JSON.stringify(msg.error))) : entry.resolve(msg.result); }
    });
  }
  call(method, params = {}, sessionId) { const id = ++this.id; const payload = { id, method, params }; if (sessionId) payload.sessionId = sessionId; return new Promise((resolve, reject) => { this.pending.set(id, { resolve, reject }); this.ws.send(JSON.stringify(payload)); }); }
}

async function launch() {
  const profile = path.join(process.cwd(), ".chrome-audit-profile");
  const child = spawn(CHROME, ["--headless=new","--disable-gpu","--hide-scrollbars","--no-first-run","--no-default-browser-check",`--remote-debugging-port=${PORT}`,`--user-data-dir=${profile}`,"about:blank"], { stdio: "ignore" });
  let json;
  for (let i=0;i<40;i++){ try { const res = await fetch(`http://127.0.0.1:${PORT}/json/version`); json = await res.json(); break; } catch { await sleep(250);} }
  if (!json?.webSocketDebuggerUrl) throw new Error("no debugger");
  const ws = new WebSocket(json.webSocketDebuggerUrl); await new Promise((r,j)=>{ws.addEventListener("open",r,{once:true}); ws.addEventListener("error",j,{once:true});});
  return { child, cdp: new CDP(ws), ws };
}

async function screenshotPage(cdp, sessionId, route, viewport) {
  await cdp.call("Emulation.setDeviceMetricsOverride", { width: viewport.width, height: viewport.height, deviceScaleFactor: 1, mobile: viewport.width < 500 }, sessionId);
  await cdp.call("Page.navigate", { url: `${BASE}${route}` }, sessionId);
  await sleep(1800);
  // settle animations
  await cdp.call("Runtime.evaluate", { expression: `new Promise(r=>{window.scrollTo(0,0); requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(r,400)));})`, awaitPromise: true }, sessionId);
  const shot = await cdp.call("Page.captureScreenshot", { format: "png", captureBeyondViewport: true }, sessionId);
  const name = `home-${viewport.label}.png`;
  await import('node:fs/promises').then(fs=>fs.writeFile(path.join(OUT,name), Buffer.from(shot.data,'base64')));
  // also capture below-the-fold
  await cdp.call("Runtime.evaluate", { expression: `window.scrollTo(0, window.innerHeight*0.85)`, returnByValue: true }, sessionId);
  await sleep(500);
  const shot2 = await cdp.call("Page.captureScreenshot", { format: "png" }, sessionId);
  await import('node:fs/promises').then(fs=>fs.writeFile(path.join(OUT,`home-${viewport.label}-fold2.png`), Buffer.from(shot2.data,'base64')));
  // console errors
  return name;
}

const { child, cdp, ws } = await launch();
try {
  await rm(OUT,{recursive:true,force:true}); await mkdir(OUT,{recursive:true});
  const { sessionId } = await cdp.call("Target.attachToTarget", { targetId: (await cdp.call("Target.createTarget",{url:"about:blank"})).targetId, flatten:true });
  await cdp.call("Page.enable", {}, sessionId);
  await cdp.call("Runtime.enable", {}, sessionId);
  const consoleErrors = [];
  // collect console
  cdp.ws.addEventListener?.("message", ()=>{});
  for (const vp of widths) {
    await screenshotPage(cdp, sessionId, "/", vp);
    console.log('shot', vp.label);
  }
  // check console errors by reloading and listening
  await cdp.call("Emulation.setDeviceMetricsOverride", { width: 1440, height: 960, deviceScaleFactor: 1, mobile: false }, sessionId);
  await cdp.call("Page.navigate", { url: `${BASE}/` }, sessionId);
  await sleep(1500);
  const metrics = await cdp.call("Runtime.evaluate", { expression: `JSON.stringify({h: document.documentElement.scrollHeight, w: document.documentElement.scrollWidth, title: document.title})`, returnByValue:true }, sessionId);
  console.log(metrics.result.value);
} finally { try{ws.close();}catch{} try{child.kill();}catch{} }
