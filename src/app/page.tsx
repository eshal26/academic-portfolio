import { LuArrowUpRight, LuFileText, LuMail } from "react-icons/lu";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { BackToTop } from "@/components/BackToTop";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/hero/Hero";
import { Md } from "@/components/Md";
import { PillNav, SiteHeader } from "@/components/Nav";
import { ProjectCard } from "@/components/ProjectCard";
import { PublicationRow } from "@/components/PublicationRow";
import { ResearchArt } from "@/components/ResearchArt";
import { SectionHeader } from "@/components/SectionHeader";
import { bio, directions, profile, projects, publications } from "@/data/profile";

const tone = {
  accent: { rule: "bg-accent" },
  blue: { rule: "bg-blue" },
  gold: { rule: "bg-gold" },
} as const;

const wrap = "mx-auto max-w-6xl px-5 sm:px-8";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <PillNav />

      <main>
        <Hero />

        {/* ---------- About ---------- */}
        <section id="about" className="border-t border-line py-20">
          <div className={wrap}>
            <div>
              <p className="text-sm font-medium text-accent">About</p>
              <h2 className="mt-1 text-[2.2rem] font-medium tracking-[-0.025em]">{profile.name}</h2>
              <div className="mt-6 max-w-2xl space-y-4 text-[1.08rem] leading-relaxed">
                {bio.map((b) => (
                  <p key={b.slice(0, 20)}>
                    <Md>{b}</Md>
                  </p>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap gap-2.5">
                {[
                  { href: `mailto:${profile.email}`, label: "Email", Icon: LuMail },
                  { href: profile.cv, label: "CV", Icon: LuFileText },
                  { href: profile.github, label: "GitHub", Icon: FaGithub },
                  { href: profile.linkedin, label: "LinkedIn", Icon: FaLinkedinIn },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-3.5 py-2 text-sm font-medium transition hover:border-accent hover:text-accent"
                  >
                    <Icon size={14} /> {label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Research directions ---------- */}
        <section id="research" className="border-t border-line py-20">
          <div className={wrap}>
            <SectionHeader title="Research directions" link={{ label: "Thesis code", href: "https://github.com/eshal26/Thesis-Code-Xceptiontime" }} />
            <div className="grid gap-10 md:grid-cols-3 md:gap-7">
              {directions.map((d) => {
                const c = tone[d.color];
                return (
                  <article key={d.title} className="flex flex-col">
                    <div className="aspect-[300/185] rounded-lg border border-line bg-surface p-3">
                      <ResearchArt kind={d.art} />
                    </div>
                    <h3 className="mt-5 text-[1.3rem] font-medium leading-snug tracking-[-0.01em]">{d.title}</h3>
                    <span className={`mt-3 h-[2px] w-8 ${c.rule}`} />
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------- Publications ---------- */}
        <section id="publications" className="bg-bg-alt py-20">
          <div className={wrap}>
            <SectionHeader title="Selected work" link={{ label: "Full CV", href: profile.cv }} />
            <div className="border-b border-line">
              {publications.map((p, i) => (
                <PublicationRow key={p.key} p={p} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Experience ---------- */}
        <section id="experience" className="py-20">
          <div className={wrap}>
            <SectionHeader title="Experience" />
            <Experience />
          </div>
        </section>

        {/* ---------- Projects ---------- */}
        <section id="projects" className="border-t border-line py-20">
          <div className={wrap}>
            <SectionHeader title="Projects & hackathons" link={{ label: "GitHub", href: profile.github }} />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((p) => (
                <ProjectCard key={p.title} p={p} />
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="border-t border-line">
        <div className={`${wrap} grid gap-8 py-12 md:grid-cols-[1fr_auto_auto] md:gap-14`}>
          <div className="flex items-start gap-4">
            <span className="text-[1.35rem] font-bold tracking-[-0.03em]">
              Eshal Ali<span className="text-accent">.</span>
            </span>
            <span className="border-l border-line pl-4 text-[0.85rem] leading-snug text-muted">
              Explainable AI for
              <br />
              neuroscience & psychiatry
            </span>
          </div>
          <div className="text-[0.9rem] leading-relaxed text-muted">
            <p>{profile.institution}</p>
            <a href={`mailto:${profile.email}`} className="mt-2 inline-flex items-center gap-1 text-accent hover:underline">
              {profile.email} <LuArrowUpRight size={14} />
            </a>
          </div>
          <div className="flex flex-col gap-3 text-[0.95rem] font-semibold">
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-accent">
              GitHub <LuArrowUpRight size={15} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-accent">
              LinkedIn <LuArrowUpRight size={15} />
            </a>
            <a href={profile.cv} className="inline-flex items-center gap-2 hover:text-accent">
              CV <LuArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <div className={`${wrap} flex flex-wrap justify-between gap-2 border-t border-line py-5 text-[0.78rem] text-muted`}>
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Last updated {profile.lastUpdated}</span>
        </div>
      </footer>

      <BackToTop />
    </>
  );
}
