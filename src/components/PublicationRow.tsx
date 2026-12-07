"use client";
import { useState } from "react";
import { LuCheck, LuCode, LuCopy, LuQuote } from "react-icons/lu";
import { profile, type Publication } from "@/data/profile";

function Cover({ p, index }: { p: Publication; index: number }) {
  // a generated "cover" tile in place of a journal cover image
  const hue = index % 2 === 0 ? "from-[#5b1414] to-[#1f0b0b]" : "from-[#1d3557] to-[#0b1422]";
  return (
    <div className={`relative flex aspect-[3/4] w-full flex-col justify-between overflow-hidden rounded-md bg-gradient-to-br ${hue} p-3 text-white shadow-sm`}>
      <span className="text-[0.95rem] font-semibold leading-tight">{p.venueChip}</span>
      <svg viewBox="0 0 100 60" className="w-full opacity-80" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M0 ${12 + i * 12} ${Array.from({ length: 20 }, (_, k) => `L${k * 5 + 5} ${12 + i * 12 + Math.sin(k * (0.9 + i * 0.35) + i) * (3 + (k % 4))}`).join(" ")}`}
            fill="none"
            stroke="white"
            strokeOpacity={0.35 + i * 0.15}
            strokeWidth="0.9"
          />
        ))}
      </svg>
      <span className="text-[0.62rem] uppercase leading-snug tracking-wider text-white/70">{p.shortName}</span>
    </div>
  );
}

export function PublicationRow({ p, index }: { p: Publication; index: number }) {
  const [cite, setCite] = useState(false);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    if (!p.bibtex) return;
    try {
      await navigator.clipboard.writeText(p.bibtex);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <article className="grid gap-5 border-t border-line py-8 sm:grid-cols-[120px_1fr] sm:gap-8">
      <div className="hidden sm:block">
        <Cover p={p} index={index} />
      </div>
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2.5 text-[0.8rem]">
            <span className="rounded border border-emerald-700/20 bg-emerald-700/10 px-2 py-0.5 font-medium text-emerald-800 dark:text-emerald-300">
              {p.venueChip}
            </span>
            <span className="font-medium text-muted">{p.status}</span>
          </div>
          <span className="text-[0.8rem] font-medium text-muted">{p.dateLabel}</span>
        </div>
        <h3 className="mt-3 text-[1.3rem] font-medium leading-snug tracking-[-0.01em]">{p.title}</h3>
        <p className="mt-2 text-[0.95rem]">
          {p.authors.map((a, i) => (
            <span key={a}>
              {a === profile.citationName ? (
                <span className="font-semibold underline decoration-accent/60 underline-offset-[3px]">{a}</span>
              ) : (
                <span className="text-muted">{a}</span>
              )}
              {i < p.authors.length - 1 && <span className="text-muted">, </span>}
            </span>
          ))}
          <span className="text-muted"> · </span>
          <em className="text-muted">{p.venue}</em>
        </p>
        <p className="mt-3 text-[0.98rem] leading-relaxed text-muted">{p.summary}</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {p.tags.map((t, i) => (
              <span
                key={t}
                className={`rounded px-2 py-0.5 text-[0.75rem] ${
                  i % 2 === 0 ? "bg-blue/10 text-blue" : "bg-accent/10 text-accent"
                }`}
              >
                {t}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-5 text-sm font-medium">
            {p.bibtex && (
              <button type="button" onClick={() => setCite((c) => !c)} aria-expanded={cite} className="inline-flex items-center gap-1.5 hover:text-accent">
                Cite <LuQuote size={14} />
              </button>
            )}
            {p.links?.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent">
                {l.label} <LuCode size={15} />
              </a>
            ))}
          </div>
        </div>
        {cite && p.bibtex && (
          <div className="relative mt-4 rounded-md border border-line bg-surface">
            <button type="button" onClick={copy} aria-label="Copy BibTeX" className="absolute right-2 top-2 rounded p-1.5 text-muted hover:text-accent">
              {copied ? <LuCheck size={15} /> : <LuCopy size={15} />}
            </button>
            <pre className="overflow-x-auto p-4 pr-10 font-mono text-[0.74rem] leading-relaxed">{p.bibtex}</pre>
          </div>
        )}
      </div>
    </article>
  );
}
