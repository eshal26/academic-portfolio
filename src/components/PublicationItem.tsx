"use client";
import { useState } from "react";
import { LuCheck, LuCopy } from "react-icons/lu";
import { profile, type Publication } from "@/data/profile";

const btn =
  "rounded border border-line px-2 py-0.5 font-sans text-[0.7rem] font-medium uppercase tracking-wider text-muted transition hover:border-accent hover:text-accent";

export function PublicationItem({ p }: { p: Publication }) {
  const [showBib, setShowBib] = useState(false);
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
    <article className="grid gap-3 sm:grid-cols-[6.5rem_1fr] sm:gap-5">
      <div>
        <span className="inline-block rounded-sm bg-accent px-2 py-1 font-sans text-[0.68rem] font-semibold tracking-wide text-bg">
          {p.venueShort}
        </span>
      </div>
      <div>
        <h3 className="font-serif text-[1.12rem] font-medium leading-snug">{p.title}</h3>
        <p className="mt-1.5 text-[0.98rem]">
          {p.authors.map((a, i) => (
            <span key={a}>
              {a === profile.citationName ? (
                <span className="font-semibold underline decoration-accent/50 underline-offset-[3px]">{a}</span>
              ) : (
                a
              )}
              {i < p.authors.length - 1 && ", "}
            </span>
          ))}
        </p>
        <p className="mt-0.5 text-[0.98rem] italic text-muted">
          {p.venue}, {p.year}
          {p.status && (
            <span className="ml-2 font-sans text-[0.68rem] font-semibold not-italic uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              {p.status}
            </span>
          )}
        </p>
        {(p.links?.length || p.bibtex) && (
          <div className="mt-2.5 flex flex-wrap gap-2">
            {p.links?.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={btn}>
                {l.label}
              </a>
            ))}
            {p.bibtex && (
              <button type="button" onClick={() => setShowBib((s) => !s)} className={btn} aria-expanded={showBib}>
                BibTeX
              </button>
            )}
          </div>
        )}
        {showBib && p.bibtex && (
          <div className="relative mt-3 rounded-md border border-line bg-surface">
            <button
              type="button"
              onClick={copy}
              aria-label="Copy BibTeX"
              className="absolute right-2 top-2 rounded p-1 text-muted hover:text-accent"
            >
              {copied ? <LuCheck size={14} /> : <LuCopy size={14} />}
            </button>
            <pre className="overflow-x-auto p-4 pr-10 font-mono text-[0.74rem] leading-relaxed">{p.bibtex}</pre>
          </div>
        )}
      </div>
    </article>
  );
}
