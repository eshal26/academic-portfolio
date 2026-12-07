import { LuArrowUpRight } from "react-icons/lu";
import type { Project } from "@/data/profile";

export function ProjectCard({ p }: { p: Project }) {
  const body = (
    <>
      <div className="flex items-center justify-between text-[0.78rem]">
        <span className="font-semibold text-accent">{p.kind}</span>
        <span className="tabular-nums text-muted">{p.date}</span>
      </div>
      <h3 className="mt-3 flex items-start justify-between gap-2 text-[1.2rem] font-medium leading-snug">
        {p.title}
        {p.href && (
          <LuArrowUpRight
            size={17}
            className="mt-1 shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
          />
        )}
      </h3>
      <p className="mt-1 text-[0.85rem] text-muted">
        {p.event}
        {p.role && (
          <>
            {" · "}
            <span className="font-semibold text-fg">{p.role}</span>
          </>
        )}
      </p>
      <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted">{p.description}</p>
      {p.tags && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <span key={t} className="rounded bg-bg-alt px-2 py-0.5 text-[0.72rem] text-muted">
              {t}
            </span>
          ))}
        </div>
      )}
    </>
  );
  const cls =
    "group flex flex-col rounded-lg border border-line bg-surface p-5 transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_12px_30px_-18px_rgba(0,0,0,0.35)]";
  return p.href ? (
    <a href={p.href} target="_blank" rel="noreferrer" className={cls}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}
