import { Reveal } from "@/components/motion/reveal";
import { ActionLink } from "@/components/ui/action-link";
import { SystemMap } from "@/components/visuals/system-map";

const seams = [
  {
    index: "01",
    title: "Surface",
    body: "Website design and development. The argument, made visible.",
  },
  {
    index: "02",
    title: "Behaviour",
    body: "Custom software and automation. The work, made repeatable.",
  },
  {
    index: "03",
    title: "Memory",
    body: "Integrations and data. The record, kept honest.",
  },
];

export function SystemsSection() {
  return (
    <section
      aria-labelledby="systems-title"
      className="relative overflow-hidden bg-paper text-ink border-t border-rule"
    >
      <div className="wrap py-[clamp(5rem,10vw,9rem)]">
        <div className="meta flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-rule pt-3.5 text-graphite">
          <p>
            <span className="text-ink">04</span>
            <span className="mx-2">—</span>
            Systems
          </p>
          <p>Interface / application / integration</p>
        </div>

        <div className="mt-[clamp(2.5rem,6vw,5rem)] grid grid-cols-4 gap-y-8 md:grid-cols-12 md:gap-x-6">
          <h2 id="systems-title" className="display-l col-span-4 max-w-[13ch] md:col-span-7">
            A website is only the{" "}
            <span className="serif-italic pr-[0.03em] font-normal">
              visible
            </span>{" "}
            part.
          </h2>

          <div className="col-span-4 grid content-end gap-5 text-[15px] leading-relaxed text-graphite md:col-span-4 md:col-start-9">
            <p className="text-ink">
              The interface is what people meet. The value is in what it sets in
              motion.
            </p>
            <p>
              We design and build across the whole layer, so the seams are
              deliberate rather than discovered in production.
            </p>
          </div>
        </div>

        <Reveal className="mt-[clamp(3rem,6vw,5rem)]">
          <SystemMap />
        </Reveal>

        <div className="mt-[clamp(2.5rem,5vw,4rem)] grid grid-cols-1 gap-px border-t border-rule pt-6 sm:grid-cols-3 sm:gap-6">
          {seams.map((seam) => (
            <div key={seam.index} className="py-3 sm:py-0">
              <p className="meta text-graphite">
                {seam.index} / {seam.title}
              </p>
              <p className="mt-3 max-w-[34ch] text-[14.5px] leading-relaxed">
                {seam.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <ActionLink href="/services" variant="solid">
            How we work
          </ActionLink>
        </div>
      </div>
    </section>
  );
}
