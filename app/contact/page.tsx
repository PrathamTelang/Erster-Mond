import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { PageHeader } from "@/components/ui/page-header";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Erster Mond. Tell us what you are making, what is not working, and what a good outcome would look like — whether it is a website, software, automation or an integration.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const configured = Boolean(
    process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL,
  );

  return (
    <>
      <PageHeader
        index="03"
        eyebrow="Contact"
        aside={site.availability}
        lines={["Tell us what", "you're making."]}
        lede={
          <p>
            A short note is enough to start. Tell us what the business does, what
            is not working, and what a good outcome would look like — a site, a
            piece of software, a process that needs joining up. If it is useful,
            include a timeline and a budget range.
          </p>
        }
      />

      <section
        aria-labelledby="enquiry-title"
        className="wrap pb-[clamp(5rem,9vw,8rem)]"
      >
        <div className="grid grid-cols-4 gap-y-12 border-t border-rule pt-5 md:grid-cols-12 md:gap-x-6">
          <div className="col-span-4 md:col-span-7">
            <h2 id="enquiry-title" className="meta mb-7 text-graphite">
              Project enquiry
            </h2>
            <ContactForm configured={configured} />
          </div>

          <aside className="col-span-4 md:col-span-4 md:col-start-9">
            <div className="border-t border-rule pt-4">
              <p className="meta text-graphite">Write directly</p>
              <a
                href={`mailto:${site.email}`}
                className="link-underline mt-3 inline-flex min-h-9 items-center text-[1.35rem] tracking-[-0.02em]"
              >
                {site.email}
              </a>
            </div>

            <div className="mt-10 border-t border-rule pt-4">
              <p className="meta text-graphite">Availability</p>
              <p className="mt-3 text-[15px]">{site.availability}</p>
            </div>

            <div className="mt-10 border-t border-rule pt-4">
              <p className="meta text-graphite">Elsewhere</p>
              <ul className="mt-3 space-y-2 text-[14px]">
                {site.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="link-underline inline-flex min-h-11 items-center text-ink"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 border-t border-rule pt-4">
              <p className="meta text-graphite">What helps</p>
              <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-graphite">
                <li>What the business does, in a sentence.</li>
                <li>The problem, as you see it.</li>
                <li>Links to anything current.</li>
                <li>A rough timeline and budget.</li>
              </ul>
            </div>

            <p className="meta mt-10 max-w-[30ch] leading-[1.9] text-graphite">
              No newsletter, no automated follow-up. Your message goes to the
              studio and stays there.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
