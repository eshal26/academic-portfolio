import { LuArrowRight } from "react-icons/lu";

export function SectionHeader({
  kicker,
  title,
  link,
}: {
  kicker?: string;
  title: string;
  link?: { label: string; href: string };
}) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div>
        {kicker && <p className="mb-2 text-sm font-medium text-accent">{kicker}</p>}
        <h2 className="font-display text-[2.3rem] font-normal leading-tight sm:text-[3rem]">{title}</h2>
      </div>
      {link && (
        <a href={link.href} className="inline-flex items-center gap-1.5 text-[0.95rem] font-semibold text-fg hover:text-accent">
          {link.label} <LuArrowRight size={16} />
        </a>
      )}
    </div>
  );
}
