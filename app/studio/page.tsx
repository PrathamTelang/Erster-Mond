import type { Metadata } from "next";
import { ActionLink } from "@/components/ui/action-link";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHead } from "@/components/ui/section-head";
import { Reveal } from "@/components/motion/reveal";
import { StudioPlate } from "@/components/visuals/studio-plate";
import { ContactCta } from "@/components/sections/contact-cta";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Erster Mond is an independent creative technology company. Small by choice: fewer projects, closer attention, one team from first question to launch.",
  alternates: { canonical: "/studio" },
};

const principles = [
  {
    title: "Idea before layout",
    body: "We start with the argument, then find the form that carries it.",
  },
  {
    title: "One team, no handoff",
    body: "The person who draws the interface is the person who builds it.",
  },
  {
    title: "The browser is the proof",
    body: "Decisions are made in the browser, with real content.",
  },
  {
    title: "Leave it cleaner",
    body: "Documented code and a system you can extend without us.",
  },
];

export default function StudioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Studio"
        aside="Independent by design"
        lines={["A small studio,", "deliberately."]}
        lede={
          <p>
            Erster Mond is an independent creative technology company. Fewer
            projects, closer attention.
          </p>
        }
      />

      <section
        aria-labelledby="principles-title"
        className="wrap pb-[clamp(4rem,8vw,7rem)]"
      >
        <SectionHead id="principles-title" title="Principles" />

        <div className="mt-[clamp(2rem,4vw,3.5rem)]">
          {principles.map((principle) => (
            <Reveal key={principle.title}>
              <div className="grid grid-cols-4 gap-y-4 border-t border-rule py-7 md:grid-cols-12 md:gap-x-6">
                <h3 className="display-m col-span-4 max-w-[18ch] md:col-span-4">
                  {principle.title}
                </h3>
                <p className="col-span-4 max-w-[48ch] text-[15px] leading-relaxed text-graphite md:col-span-5 md:col-start-8">
                  {principle.body}
                </p>
              </div>
            </Reveal>
          ))}
          <div className="border-t border-rule" />
        </div>
      </section>

      <section
        aria-labelledby="name-title"
        className="wrap pb-[clamp(4rem,8vw,7rem)]"
      >
        <div className="grid grid-cols-4 gap-y-10 border-t border-rule pt-4 md:grid-cols-12 md:gap-x-6">
          <Reveal className="col-span-4 md:col-span-5">
            <StudioPlate />
          </Reveal>

          <div className="col-span-4 md:col-span-6 md:col-start-7 md:self-end">
            <p className="meta text-graphite">The name</p>
            <h2 id="name-title" className="display-l mt-4 max-w-[12ch]">
              First moon.
            </h2>
            <div className="prose-edit mt-6">
              <p>
                Not the full moon, but the first one: the version where
                character is decided.
              </p>
            </div>
            <div className="mt-8">
              <ActionLink href="/services" variant="text">
                Services &amp; approach
              </ActionLink>
            </div>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
