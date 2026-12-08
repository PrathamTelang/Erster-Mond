"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Magnetic } from "@/components/motion/magnetic";
import { site } from "@/lib/site";

type Status = "idle" | "submitting" | "sent" | "error" | "unconfigured";

const fieldClass =
  "w-full bg-transparent px-3 py-3 text-[20px] text-ink placeholder:text-ink";

const fieldWrap =
  "border border-graphite/80 bg-paper-mid/20 transition-colors focus-within:border-signal";

const labelClass = "meta mb-2 block text-ink";

export function ContactForm({ configured }: { configured: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [sentTo, setSentTo] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        code?: string;
        error?: string;
      } | null;

      if (response.ok && payload?.ok) {
        setSentTo(String(data.email ?? ""));
        setStatus("sent");
        form.reset();
        return;
      }

      if (response.status === 503 && payload?.code === "not_configured") {
        setStatus("unconfigured");
        setMessage(
          payload.error ??
            `The form is not connected yet. Please write to ${site.email}.`,
        );
        return;
      }

      setStatus("error");
      setMessage(
        payload?.error ??
          `Something went wrong sending the message. Please email ${site.email}.`,
      );
    } catch {
      setStatus("error");
      setMessage(
        `The message could not be sent. Please check your connection or email ${site.email}.`,
      );
    }
  }

  if (status === "sent") {
    return (
      <div
        role="status"
        className="flex min-h-[420px] flex-col justify-between border border-rule bg-paper-mid/30 p-6 sm:p-8"
      >
        <p className="meta text-signal">Message sent</p>
        <div>
          <p className="display-m max-w-[16ch]">Thank you. It is with us.</p>
          <p className="mt-5 max-w-[42ch] text-[20px] leading-relaxed text-ink">
            We will reply to{" "}
            <span className="text-ink">{sentTo || "your address"}</span>. Every
            enquiry is read by the studio.
          </p>
        </div>
        <button
          type="button"
          data-sound="tap"
          onClick={() => setStatus("idle")}
          className="group inline-flex w-fit items-center gap-2 text-[13px] font-medium"
        >
          <span className="link-underline">Send another message</span>
          <ArrowUpRight
            aria-hidden="true"
            className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </button>
      </div>
    );
  }

  const blocked = !configured;
  const busy = status === "submitting";

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
      {blocked ? (
        <div className="border-l-2 border-signal bg-paper-mid/30 p-4">
          <p className="meta text-signal">Form not connected</p>
          <p className="mt-2 text-[14px] leading-relaxed text-ink">
            Message delivery is not configured in this build. Please write
            directly to{" "}
            <a href={`mailto:${site.email}`} className="link-underline text-ink">
              {site.email}
            </a>
            .
          </p>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Name
          </label>
          <div className={fieldWrap}>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              maxLength={100}
              placeholder="Your name"
              className={fieldClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <div className={fieldWrap}>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              maxLength={254}
              placeholder="you@company.com"
              className={fieldClass}
            />
          </div>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className={labelClass}>
            Company <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <div className={fieldWrap}>
            <input
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              maxLength={120}
              placeholder="Where you work"
              className={fieldClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="budget" className={labelClass}>
            Budget <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <div className={`${fieldWrap} relative`}>
            <select
              id="budget"
              name="budget"
              defaultValue=""
              className={`${fieldClass} appearance-none pr-10`}
            >
              <option value="">Select a range</option>
              <option value="Under â‚¬10k">Under â‚¬10k</option>
              <option value="â‚¬10kâ€“25k">â‚¬10kâ€“25k</option>
              <option value="â‚¬25kâ€“50k">â‚¬25kâ€“50k</option>
              <option value="â‚¬50k+">â‚¬50k+</option>
              <option value="Not sure yet">Not sure yet</option>
            </select>
            <svg
              aria-hidden="true"
              viewBox="0 0 12 8"
              className="pointer-events-none absolute right-3 top-1/2 h-2 w-3 -translate-y-1/2 text-ink"
            >
              <path
                d="M1 1.5 6 6.5l5-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            </svg>
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="projectType" className={labelClass}>
          What do you need?
        </label>
        <div className={`${fieldWrap} relative`}>
          <select
            id="projectType"
            name="projectType"
            defaultValue=""
            className={`${fieldClass} appearance-none pr-10`}
          >
            <option value="">Select one</option>
            <option value="Website">A new website or rebuild</option>
            <option value="Custom software">Custom software or a portal</option>
            <option value="Automation">Automation or a workflow problem</option>
            <option value="Integrations">Integrations or data</option>
            <option value="Digital product">A digital product</option>
            <option value="Not sure">Not sure yet</option>
            <option value="Something else">Something else</option>
          </select>
          <svg
            aria-hidden="true"
            viewBox="0 0 12 8"
            className="pointer-events-none absolute right-3 top-1/2 h-2 w-3 -translate-y-1/2 text-ink"
          >
            <path
              d="M1 1.5 6 6.5l5-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            />
          </svg>
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          The project
        </label>
        <div className={fieldWrap}>
          <textarea
            id="message"
            name="message"
            required
            minLength={10}
            maxLength={5000}
            rows={6}
            placeholder="What are you making, what is not working, and what would a good outcome look like?"
            className={`${fieldClass} resize-y`}
          />
        </div>
      </div>

      <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <Magnetic>
          <button
            type="submit"
            data-sound="tap"
            disabled={busy || blocked}
            className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-[14px] font-medium text-paper transition-colors duration-300 hover:bg-graphite disabled:cursor-not-allowed disabled:border disabled:border-rule disabled:bg-transparent disabled:text-ink"
          >
            {busy ? "Sendingâ€¦" : "Send enquiry"}
            <ArrowUpRight
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </button>
        </Magnetic>
        <p className="meta max-w-[30ch] leading-[1.7] text-ink">
          Name, email and message are required. Nothing else is.
        </p>
      </div>

      <div aria-live="polite" role="status">
        {status === "error" || status === "unconfigured" ? (
          <p className="mt-2 border-l-2 border-signal bg-paper-mid/30 p-3 text-[13.5px] leading-relaxed text-ink">
            {message}
          </p>
        ) : null}
      </div>
    </form>
  );
}



