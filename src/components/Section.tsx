export function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="py-10 first:pt-0">
      <h2 className="mb-7 flex items-center gap-4 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-accent">
        {title}
        <span className="h-px flex-1 bg-line" />
      </h2>
      {children}
    </section>
  );
}
