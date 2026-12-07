"use client";
import { useState } from "react";
import { LuArrowUpRight, LuChevronDown } from "react-icons/lu";
import { experience, type Entry } from "@/data/profile";
import { Md } from "./Md";

const filters = ["All", "Research", "Teaching", "Industry"] as const;

function Row({ e, defaultOpen }: { e: Entry; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <li className="border-t border-line">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="grid w-full grid-cols-1 gap-1 py-5 text-left sm:grid-cols-[150px_1fr_auto] sm:items-baseline sm:gap-6"
      >
        <span className="text-[0.85rem] tabular-nums text-muted">{e.date}</span>
        <span>
          <span className="block text-[1.1rem] font-medium leading-snug">{e.title}</span>
          <span className="mt-0.5 block text-[0.88rem] text-muted">
            {e.org}
            {e.location && ` · ${e.location}`}
          </span>
        </span>
        <span className="hidden items-center gap-3 sm:flex">
          <span className="rounded-full border border-line px-2 py-0.5 text-[0.72rem] text-muted">{e.kind}</span>
          <LuChevronDown size={18} className={`text-muted transition-transform ${open ? "rotate-180" : ""}`} />
        </span>
      </button>
      {open && (
        <div className="pb-6 sm:pl-[174px]">
          {e.orgDetail && <p className="mb-2 text-[0.9rem] text-muted">{e.orgDetail}</p>}
          {e.bullets && (
            <ul className="space-y-1.5 text-[0.98rem] leading-relaxed">
              {e.bullets.map((b, i) => (
                <li key={i} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-accent/70">
                  <Md>{b}</Md>
                </li>
              ))}
            </ul>
          )}
          {e.link && (
            <a href={e.link.href} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
              {e.link.label} <LuArrowUpRight size={14} />
            </a>
          )}
        </div>
      )}
    </li>
  );
}

export function Experience() {
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const shown = experience.filter((e) => f === "All" || e.kind === f);
  return (
    <>
      <div role="tablist" aria-label="Filter experience" className="mb-6 flex flex-wrap gap-2">
        {filters.map((x) => (
          <button
            key={x}
            role="tab"
            aria-selected={f === x}
            type="button"
            onClick={() => setF(x)}
            className={`rounded-full px-3.5 py-1.5 text-sm transition ${
              f === x ? "bg-fg text-bg" : "border border-line text-muted hover:border-fg/40 hover:text-fg"
            }`}
          >
            {x}
          </button>
        ))}
      </div>
      <ul className="border-b border-line">
        {shown.map((e, i) => (
          <Row key={e.title} e={e} defaultOpen={i === 0 && e.kind === "Research"} />
        ))}
      </ul>
    </>
  );
}
