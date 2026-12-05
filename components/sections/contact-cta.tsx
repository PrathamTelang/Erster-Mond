import { Reveal } from "@/components/motion/reveal";
import { ActionLink } from "@/components/ui/action-link";
import { site } from "@/lib/site";

export function ContactCta() {
  return (
    <section className="relative overflow-hidden border-t border-rule bg-paper text-ink">
      <div className="wrap py-[clamp(5rem,11vw,10rem)]">
        <p className="meta border-t border-rule pt-3.5 text-graphite">
          Contact
        </p>

        <Reveal>
          <h2 className="display-l mt-[clamp(2.5rem,6vw,5rem)] max-w-[14ch]">
            Have something in mind?
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-12 flex flex-col gap-8 border-t border-rule pt-8 md:flex-row md:items-end md:justify-between">
            <a
              href={`mailto:${site.email}`}
              className="link-underline inline-flex min-h-11 items-center text-[clamp(1.35rem,4.4vw,3.75rem)] font-medium tracking-[-0.03em]"
            >
              {site.email}
            </a>
            <ActionLink href="/contact" variant="light">
              Start a project
            </ActionLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
