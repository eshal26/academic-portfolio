import { EntryItem } from "@/components/EntryItem";
import { ProjectCard } from "@/components/ProjectCard";
import { PublicationItem } from "@/components/PublicationItem";
import { Section } from "@/components/Section";
import { Sidebar } from "@/components/Sidebar";
import {
  courses,
  education,
  otherExperience,
  profile,
  projects,
  publications,
  research,
  skills,
  teaching,
} from "@/data/profile";

export default function Home() {
  return (
    <>
      <div className="mx-auto max-w-[1120px] lg:grid lg:grid-cols-[280px_1fr] lg:gap-16 lg:px-10">
        <Sidebar />

        <main className="px-5 pb-16 pt-10 sm:px-8 lg:max-w-[700px] lg:px-0 lg:pt-16">
          {/* About */}
          <section id="about" className="pb-10">
            <h1 className="mb-6 font-serif text-4xl font-medium tracking-tight lg:hidden">{profile.name}</h1>
            <div className="space-y-4 text-[1.13rem] leading-[1.75]">
              <p>
                I am a Computer and Information Sciences graduate of the{" "}
                <a className="link" href={profile.institutionUrl}>
                  Pakistan Institute of Engineering and Applied Sciences (PIEAS)
                </a>
                . My research looks at whether machine-learning models of brain activity rely on{" "}
                <em>neurophysiologically meaningful signals</em>.
              </p>
              <p>
                For my undergraduate thesis, advised by Dr. Naeem Akhter and Dr. Kamran Safdar, I used concept
                activation vectors (TCAV) to test which established EEG depression biomarkers a deep classifier
                encodes, and adapted the pipeline to portable consumer-grade headsets. This work was accepted at{" "}
                <em>IEEE FIT 2026</em>.
              </p>
            </div>
          </section>

          <Section id="publications" title="Publications">
            <div className="space-y-10">
              {publications.map((group) => (
                <div key={group.heading}>
                  <h3 className="mb-5 font-serif text-[0.98rem] italic text-muted">{group.heading}</h3>
                  <div className="space-y-8">
                    {group.items.map((p) => (
                      <PublicationItem key={p.key} p={p} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section id="research" title="Research Experience">
            {research.map((e) => (
              <EntryItem key={e.title} e={e} />
            ))}
          </Section>

          <Section id="projects" title="Projects & Hackathons">
            <div className="grid gap-4 sm:grid-cols-2">
              {projects.map((p) => (
                <ProjectCard key={p.title} p={p} />
              ))}
            </div>
          </Section>

          <Section id="teaching" title="Teaching">
            {teaching.map((e) => (
              <EntryItem key={e.title} e={e} />
            ))}
          </Section>

          <Section id="education" title="Education">
            {education.map((e) => (
              <EntryItem key={e.title} e={e} />
            ))}
            <h3 className="mb-3 mt-8 font-serif text-[0.98rem] italic text-muted">Ongoing coursework in neuroscience</h3>
            <ul className="space-y-2">
              {courses.map((c) => (
                <li key={c.title} className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <span className="text-[1.02rem]">
                    {c.title} <span className="font-sans text-[0.82rem] text-muted">· {c.org}</span>
                  </span>
                  <span className="shrink-0 font-sans text-[0.78rem] text-muted">{c.status}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="experience" title="Industry Experience">
            {otherExperience.map((e) => (
              <EntryItem key={e.title} e={e} />
            ))}
          </Section>

          <Section id="skills" title="Skills">
            <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[11rem_1fr]">
              {skills.map((s) => (
                <div key={s.label} className="contents">
                  <dt className="font-sans text-[0.82rem] font-semibold">{s.label}</dt>
                  <dd className="mb-2 text-[1.02rem] text-muted sm:mb-0">{s.items}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <footer className="mt-10 border-t border-line pt-6 font-sans text-[0.75rem] text-muted">
            © {new Date().getFullYear()} {profile.name} · Last updated {profile.lastUpdated}
          </footer>
        </main>
      </div>
    </>
  );
}
