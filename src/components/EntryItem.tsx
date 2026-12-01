import type { Entry } from "@/data/profile";
import { Md } from "./Md";

export function EntryItem({ e }: { e: Entry }) {
  return (
    <article className="relative border-l border-line pb-9 pl-6 last:pb-0">
      <span className="absolute -left-[4.5px] top-[0.55rem] h-2 w-2 rounded-full border border-accent bg-bg" />
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <h3 className="font-serif text-[1.12rem] font-medium leading-snug">
          {e.title}
          {e.link && (
            <a href={e.link.href} className="ml-2 whitespace-nowrap font-sans text-xs font-medium text-accent hover:underline">
              [{e.link.label}]
            </a>
          )}
        </h3>
        <span className="shrink-0 font-sans text-[0.8rem] tabular-nums text-muted">{e.date}</span>
      </div>
      <p className="mt-1 font-sans text-[0.84rem] text-muted">
        <span className="italic">{e.org}</span>
        {e.location && <> · {e.location}</>}
      </p>
      {e.orgDetail && <p className="font-sans text-[0.84rem] text-muted">{e.orgDetail}</p>}
      {e.bullets && (
        <ul className="mt-3 space-y-1.5 text-[1.02rem] leading-relaxed">
          {e.bullets.map((b, i) => (
            <li
              key={i}
              className="relative pl-4 before:absolute before:left-0 before:top-[0.72em] before:h-[3px] before:w-[3px] before:rounded-full before:bg-muted"
            >
              <Md>{b}</Md>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
