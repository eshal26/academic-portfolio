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
import { bio, directions, education, profile, projects, publications, stats } from "@/data/profile";

const tone = {
  accent: { text: "text-accent", rule: "bg-accent" },
  blue: { text: "text-blue", rule: "bg-blue" },
  gold: { text: "text-gold", rule: "bg-gold" },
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
          <div className={`${wrap} grid gap-12 lg:grid-cols-[260px_1fr] lg:gap-16`}>
            <dl className="grid grid-cols-3 gap-4 lg:grid-cols-1 lg:gap-6">
              {stats.map((s) => (
                <div key={s.value} className="border-l-2 border-accent/70 pl-4">
                  <dt className="text-[2rem] font-semibold leading-none tracking-tight text-fg sm:text-[2.4rem]">{s.value}</dt>
                  <dd className="mt-2 text-[0.8rem] leading-snug text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>

            <div>
              <p className="text-sm font-medium text-accent">About</p>
              <h2 className="mt-1 text-[2.2rem] font-medium tracking-[-0.025em]">{profile.name}</h2>
              <div className="mt-3 space-y-0.5 text-[1rem] text-fg/85">
                <p>{education.degree}, {education.date}</p>
                <p>
                  <a className="hover:text-accent" href={profile.institutionUrl} target="_blank" rel="noreferrer">
                    {education.school}
                  </a>
                </p>
                <p className="text-muted">{education.detail}</p>
              </div>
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
                    <p className="mt-3 text-[0.98rem] leading-relaxed text-muted">{d.description}</p>
                    <p className={`mt-4 text-sm font-semibold ${c.text}`}>Example work</p>
                    <a
                      href={d.example.href}
                      {...(d.example.href?.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="group mt-2 block rounded-lg border border-line bg-surface p-4 transition hover:border-fg/25"
                    >
                      <p className="text-[0.78rem] text-muted">{d.example.label}</p>
                      <p className="mt-1 flex items-start justify-between gap-2 text-[1.05rem] font-semibold leading-snug">
                        {d.example.title}
                        <LuArrowUpRight size={15} className="mt-1 shrink-0 text-muted transition group-hover:text-fg" />
                      </p>
                      <p className="mt-1.5 text-[0.92rem] leading-relaxed text-muted">{d.example.text}</p>
                    </a>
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
            <p>{profile.degree}</p>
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
