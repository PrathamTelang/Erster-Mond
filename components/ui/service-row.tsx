import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/lib/services";

export function ServiceRow({ service }: { service: Service }) {
  return (
    <Link
      href={`/services#${service.slug}`}
      className="group block border-t border-rule py-6 md:py-7"
    >
      <div className="flex items-baseline gap-4 md:gap-7">
        <span className="meta shrink-0 text-graphite">{service.index}</span>
        <h3 className="display-m flex-1 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:group-hover:translate-x-1.5">
          {service.title}
        </h3>
        <p className="hidden max-w-[26ch] text-[13.5px] leading-snug text-graphite lg:block">
          {service.summary}
        </p>
        <ArrowUpRight
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-graphite transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
        />
      </div>

      <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:grid-rows-[0fr] lg:group-hover:grid-rows-[1fr] lg:group-focus-visible:grid-rows-[1fr]">
        <div className="overflow-hidden">
          <div className="mt-4 flex flex-col gap-4 md:ml-11 md:flex-row md:items-baseline md:gap-8">
            <p className="max-w-[40ch] text-[13.5px] leading-relaxed text-graphite lg:hidden">
              {service.summary}
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1.5 border-l border-rule pl-5 text-[12.5px] text-graphite">
              {service.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Link>
  );
}
