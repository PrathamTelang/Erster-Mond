type SectionHeadProps = {
  index: string;
  title: string;
  aside?: React.ReactNode;
  id?: string;
};

export function SectionHead({ index, title, aside, id }: SectionHeadProps) {
  return (
    <div id={id} className="hairline pt-3.5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
        <p className="meta text-graphite">
          <span className="text-ink">{index}</span>
          <span className="mx-2">—</span>
          {title}
        </p>
        {aside ? <div className="meta text-graphite">{aside}</div> : null}
      </div>
    </div>
  );
}
