import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Imprint",
  description:
    "Imprint and provider information for Erster Mond, an independent creative technology company.",
  alternates: { canonical: "/imprint" },
  robots: { index: false, follow: true },
};

export default function ImprintPage() {
  return (
    <>
      <PageHeader
        index="04"
        eyebrow="Legal"
        aside="Imprint"
        lines={["Imprint."]}
      />

      <div className="wrap pb-[clamp(4rem,8vw,7rem)]">
        <div className="grid grid-cols-4 gap-y-10 border-t border-rule pt-5 md:grid-cols-12 md:gap-x-6">
          <p className="meta col-span-4 text-graphite md:col-span-3">
            Provider
          </p>
          <div className="prose-edit col-span-4 md:col-span-7 md:col-start-5">
            <p>
              Erster Mond
              <br />
              Independent creative technology company
              <br />
              <a href="mailto:hello@erstermond.studio" className="link-underline">
                hello@erstermond.studio
              </a>
            </p>

            <div className="mt-8 border-l-2 border-signal bg-paper-deep/60 p-4">
              <p className="meta text-signal">To complete before launch</p>
              <p className="mt-2 text-[14px] leading-relaxed text-graphite">
                The registered legal entity, business address, VAT or
                registration number, and the person responsible for content have
                not been supplied. They must be added here before the site is
                published. Nothing has been invented in their place.
              </p>
            </div>

            <h2 className="meta mt-10 text-graphite">Liability for content</h2>
            <p className="mt-3">
              The contents of this site have been prepared with care. However, no
              guarantee can be given for the accuracy, completeness or currency
              of the content. As a service provider, we are responsible for our
              own content on these pages, but not obliged to monitor transmitted
              or stored third-party information.
            </p>

            <h2 className="meta mt-8 text-graphite">Liability for links</h2>
            <p className="mt-3">
              This site contains links to external websites. Their content is
              outside our control, and responsibility for it lies with the
              respective operator. Linked pages were checked for obvious legal
              issues at the time of linking. No infringements were apparent.
            </p>

            <h2 className="meta mt-8 text-graphite">Copyright</h2>
            <p className="mt-3">
              The design, code and written content of this site are the work of
              Erster Mond unless stated otherwise. Concept project names and
              materials are fictional and do not represent real clients. Text and
              images may not be reproduced without permission.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
