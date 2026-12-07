"use client";
import { useEffect, useState } from "react";
import type { IconType } from "react-icons";
import {
  LuArrowRight,
  LuBriefcase,
  LuFileText,
  LuHouse,
  LuMicroscope,
  LuRocket,
} from "react-icons/lu";
import { profile } from "@/data/profile";
import { ThemeToggle } from "./ThemeToggle";

const items: { id: string; label: string; icon: IconType }[] = [
  { id: "home", label: "Home", icon: LuHouse },
  { id: "research", label: "Research", icon: LuMicroscope },
  { id: "publications", label: "Publications", icon: LuFileText },
  { id: "experience", label: "Experience", icon: LuBriefcase },
  { id: "projects", label: "Projects", icon: LuRocket },
];

function useActive() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.3;
      let current = "home";
      for (const el of els) if (el.offsetTop <= y) current = el.id;
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return active;
}

export function SiteHeader() {
  return (
    <header className="relative z-30 mx-auto flex max-w-6xl items-center justify-between px-5 pt-6 sm:px-8">
      <a href="#home" className="flex items-center gap-4">
        <span className="font-display text-[1.75rem] leading-none text-fg">
          Eshal <span className="italic text-accent">Ali</span>
        </span>
        <span className="hidden border-l border-line pl-4 text-[0.78rem] leading-tight text-muted sm:block">
          Explainable AI for
          <br />neuroscience & psychiatry
        </span>
      </a>
      <div className="flex items-center gap-2">
        <a
          href={profile.cv}
          className="hidden items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-sm font-medium text-fg transition hover:border-accent hover:text-accent sm:inline-flex"
        >
          <LuFileText size={14} /> CV
        </a>
        <ThemeToggle />
      </div>
    </header>
  );
}

export function PillNav() {
  const active = useActive();
  return (
    <nav aria-label="Sections" className="sticky top-3 z-40 mt-4 flex justify-center px-3">
      <div className="flex max-w-full items-center gap-0.5 overflow-x-auto rounded-xl border border-line bg-surface/85 p-1 shadow-[0_10px_30px_-16px_rgba(15,30,60,0.35)] backdrop-blur-md [scrollbar-width:none]">
        {items.map(({ id, label, icon: Icon }) => {
          const on = active === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              aria-current={on ? "true" : undefined}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-[0.85rem] transition ${
                on ? "bg-accent/10 font-semibold text-accent" : "text-muted hover:bg-bg-alt hover:text-fg"
              }`}
            >
              <Icon size={15} />
              <span className={on ? "" : "hidden md:inline"}>{label}</span>
            </a>
          );
        })}
        <span className="mx-1 hidden h-5 w-px bg-line md:block" />
        <a
          href={`mailto:${profile.email}`}
          className="hidden shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-[0.85rem] text-muted transition hover:text-accent md:inline-flex"
        >
          Contact <LuArrowRight size={14} />
        </a>
      </div>
    </nav>
  );
}
