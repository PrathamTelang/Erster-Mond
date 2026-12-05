import { MaskLines } from "@/components/motion/mask-lines";

type PageHeaderProps = {
  index: string;
  eyebrow: string;
  lines: React.ReactNode[];
  aside?: string;
  lede?: React.ReactNode;
  children?: React.ReactNode;
};

export function PageHeader({
  index,
  eyebrow,
  lines,
  aside,
  lede,
  children,
}: PageHeaderProps) {
  return (
    <section className="wrap pb-[clamp(3rem,6vw,5.5rem)] pt-[clamp(2.5rem,6vw,5.5rem)]">
      <div className="hairline flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 pt-3.5">
        <p className="meta text-graphite">
          <span className="text-ink">{index}</span>
          <span className="mx-2">—</span>
          {eyebrow}
        </p>
        {aside ? <p className="meta text-graphite">{aside}</p> : null}
      </div>

      <h1 className="display-xl mt-[clamp(2rem,5vw,4.5rem)] max-w-[15ch]">
        <MaskLines onLoad lines={lines} delay={0.08} />
      </h1>

      {lede ? (
        <div className="mt-[clamp(2rem,4vw,3.5rem)] grid grid-cols-4 gap-y-6 md:grid-cols-8 lg:grid-cols-12">
          <div className="body-lg col-span-4 max-w-[46ch] md:col-span-5 md:col-start-4 lg:col-span-5 lg:col-start-5">
            {lede}
          </div>
        </div>
      ) : null}

      {children}
    </section>
  );
}
