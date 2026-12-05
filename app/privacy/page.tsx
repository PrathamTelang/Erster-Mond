import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Erster Mond handles personal data: what the contact form collects, why, who processes it and how to exercise your rights.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        index="05"
        eyebrow="Legal"
        aside="Privacy"
        lines={["Privacy."]}
      />

      <div className="wrap pb-[clamp(4rem,8vw,7rem)]">
        <div className="grid grid-cols-4 gap-y-10 border-t border-rule pt-5 md:grid-cols-12 md:gap-x-6">
          <p className="meta col-span-4 leading-[1.8] text-graphite md:col-span-3">
            Last updated
            <br />
            December 2026
          </p>

          <div className="prose-edit col-span-4 md:col-span-7 md:col-start-5">
            <h2 className="meta text-graphite">The short version</h2>
            <p className="mt-3">
              This site sets no advertising cookies and runs no third-party
              analytics. If you send an enquiry, we receive what you write and
              use it to reply. Nothing else.
            </p>

            <h2 className="meta mt-10 text-graphite">Who is responsible</h2>
            <p className="mt-3">
              The controller for data processed through this site is Erster Mond,
              reachable at{" "}
              <a href={`mailto:${site.email}`} className="link-underline">
                {site.email}
              </a>
              . The full provider details, including the registered entity and
              address, belong in the{" "}
              <a href="/imprint" className="link-underline">
                imprint
              </a>{" "}
              and must be completed before launch.
            </p>

            <h2 className="meta mt-10 text-graphite">The contact form</h2>
            <p className="mt-3">
              When you use the contact form, we collect your name, email address
              and message, plus any company, project type or budget range you
              choose to provide. This data is used solely to answer your enquiry
              and, where relevant, to prepare a proposal. The legal basis is our
              legitimate interest in responding to business enquiries and, where
              an engagement follows, the performance of a contract.
            </p>
            <p className="mt-3">
              Delivery is handled by Resend, an email delivery service, acting as
              a processor. Enquiries are sent to the studio mailbox and kept
              only as long as needed to handle the enquiry and any resulting
              work, after which they are deleted.
            </p>

            <h2 className="meta mt-10 text-graphite">Server logs</h2>
            <p className="mt-3">
              The hosting provider records technical request data — such as IP
              address, timestamp, requested path and user agent — in standard
              server logs for security and reliability. These logs are not used
              to identify individuals or build profiles.
            </p>

            <h2 className="meta mt-10 text-graphite">Cookies and analytics</h2>
            <p className="mt-3">
              This site does not set cookies for advertising or analytics, and
              does not embed third-party tracking scripts. Embedded fonts are
              served from this domain. If that changes, this page and any
              required consent will be updated first.
            </p>

            <h2 className="meta mt-10 text-graphite">Your rights</h2>
            <p className="mt-3">
              You have the right to request access to the personal data we hold
              about you, to have it corrected or erased, to restrict or object to
              its processing, and to receive it in a portable form. To exercise
              any of these rights, write to{" "}
              <a href={`mailto:${site.email}`} className="link-underline">
                {site.email}
              </a>
              . You also have the right to complain to a data protection
              supervisory authority in your country of residence.
            </p>

            <div className="mt-10 border-l-2 border-signal bg-paper-deep/60 p-4">
              <p className="meta text-signal">To complete before launch</p>
              <p className="mt-2 text-[14px] leading-relaxed text-graphite">
                Confirm the hosting provider and its processing location, the
                registered controller details, and the applicable supervisory
                authority. The text above is a working draft, not legal advice.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
