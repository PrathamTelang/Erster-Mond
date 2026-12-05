import { Reveal } from "@/components/motion/reveal";
import { SystemMap } from "@/components/visuals/system-map";

export function SystemsSection() {
  return (
    <section
      aria-labelledby="systems-title"
      className="relative overflow-hidden border-t border-rule bg-paper text-ink"
    >
      <div className="wrap py-[clamp(5rem,10vw,9rem)]">
        <div className="hairline flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 pt-3.5 text-graphite">
          <p className="meta">Systems</p>
          <p className="meta">Interface / application / integration</p>
        </div>

        <div className="mt-[clamp(2.5rem,6vw,5rem)] grid grid-cols-4 gap-y-8 md:grid-cols-12 md:gap-x-6">
          <h2
            id="systems-title"
            className="display-l col-span-4 max-w-[13ch] md:col-span-7"
          >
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
              We build the whole layer, so the seams are deliberate.
            </p>
          </div>
        </div>

        <Reveal className="mt-[clamp(3rem,6vw,5rem)]">
          <SystemMap />
        </Reveal>
      </div>
    </section>
  );
}
