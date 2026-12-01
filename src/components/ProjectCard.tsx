import { LuArrowUpRight } from "react-icons/lu";
import type { Project } from "@/data/profile";

export function ProjectCard({ p }: { p: Project }) {
  const body = (
    <>
      <div className="flex items-center justify-between font-sans text-[0.68rem] font-semibold uppercase tracking-wider">
        <span className="text-accent">{p.kind}</span>
        <span className="tabular-nums text-muted">{p.date}</span>
      </div>
      <h3 className="mt-3 flex items-start justify-between gap-2 font-serif text-[1.15rem] font-medium leading-snug">
        {p.title}
        {p.href && (
          <LuArrowUpRight
            size={16}
            className="mt-1 shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
          />
        )}
      </h3>
      <p className="mt-1 font-sans text-[0.8rem] text-muted">
        {p.event}
        {p.role && (
          <>
            {" · "}
            <span className="font-medium text-fg">{p.role}</span>
          </>
        )}
      </p>
      <p className="mt-3 flex-1 text-[0.98rem] leading-relaxed">{p.description}</p>
      {p.tags && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <span key={t} className="rounded-full border border-line px-2 py-0.5 font-sans text-[0.68rem] text-muted">
              {t}
            </span>
          ))}
        </div>
      )}
    </>
  );

  const cls =
    "group flex flex-col rounded-lg border border-line bg-surface/60 p-5 transition hover:border-accent/60 hover:bg-surface";

  return p.href ? (
    <a href={p.href} target="_blank" rel="noreferrer" className={cls}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}
