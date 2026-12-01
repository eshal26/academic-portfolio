"use client";
import { useEffect, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { LuFileText, LuMail } from "react-icons/lu";
import { profile } from "@/data/profile";
import { ThemeToggle } from "./ThemeToggle";

export const navItems = [
  { id: "about", label: "About" },
  { id: "publications", label: "Publications" },
  { id: "research", label: "Research" },
  { id: "projects", label: "Projects & Hackathons" },
  { id: "teaching", label: "Teaching" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
];

function useActiveSection() {
  const [active, setActive] = useState("about");
  useEffect(() => {
    const els = navItems.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  return active;
}

const contacts = [
  { href: `mailto:${profile.email}`, label: "Email", icon: LuMail },
  { href: profile.github, label: "GitHub", icon: FaGithub },
  { href: profile.linkedin, label: "LinkedIn", icon: FaLinkedinIn },
];

export function Sidebar() {
  const active = useActiveSection();

  return (
    <>
      {/* Mobile header */}
      <header className="no-print sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur lg:hidden">
        <div className="flex h-14 items-center justify-between px-5">
          <a href="#about" className="font-serif text-lg font-medium">{profile.name}</a>
          <div className="flex items-center gap-2">
            <a href={profile.cv} className="rounded-md border border-line px-2.5 py-1 font-sans text-xs font-medium text-muted hover:border-accent hover:text-accent">
              CV
            </a>
            <ThemeToggle />
          </div>
        </div>
        <nav className="flex gap-5 overflow-x-auto px-5 pb-2.5 font-sans text-[0.8rem] [scrollbar-width:none]">
          {navItems.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={`whitespace-nowrap ${active === n.id ? "text-accent" : "text-muted"}`}>
              {n.label}
            </a>
          ))}
        </nav>
      </header>

      {/* Desktop sidebar */}
      <aside className="hidden lg:block">
        <div className="sticky top-0 flex h-screen flex-col py-16">
          <a href="#about" className="font-serif text-[2.1rem] font-medium leading-tight tracking-tight">
            {profile.name}
          </a>
          <p className="mt-3 font-sans text-[0.82rem] leading-relaxed text-muted">
            {profile.affiliation}
            <br />
            <a href={profile.institutionUrl} className="hover:text-accent">{profile.institution}</a>
          </p>

          <div className="mt-6 flex items-center gap-2">
            {contacts.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                title={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line text-muted transition hover:border-accent hover:text-accent"
              >
                <Icon size={15} />
              </a>
            ))}
            <ThemeToggle />
          </div>

          <a
            href={profile.cv}
            className="mt-4 inline-flex w-fit items-center gap-2 rounded-md bg-accent px-3.5 py-2 font-sans text-[0.8rem] font-medium text-bg transition hover:opacity-90"
          >
            <LuFileText size={14} /> Curriculum Vitae
          </a>

          <nav className="mt-10 flex flex-col gap-0.5 font-sans text-[0.82rem]">
            {navItems.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className={`group flex items-center gap-3 py-1 transition ${active === n.id ? "text-fg" : "text-muted hover:text-fg"}`}
              >
                <span className={`h-px transition-all ${active === n.id ? "w-8 bg-accent" : "w-4 bg-line group-hover:w-6 group-hover:bg-muted"}`} />
                {n.label}
              </a>
            ))}
          </nav>

          <p className="mt-auto font-sans text-[0.72rem] text-muted">{profile.email}</p>
        </div>
      </aside>
    </>
  );
}
