// Small, data-flavoured illustrations for the research-direction cards.

export function ResearchArt({ kind }: { kind: "spectrum" | "concepts" | "headset" }) {
  if (kind === "spectrum") {
    // power spectrum per band, MDD vs control
    const bars = [
      { band: "δ", a: 0.55, b: 0.5 },
      { band: "θ", a: 0.72, b: 0.5 },
      { band: "α", a: 0.95, b: 0.7 },
      { band: "β", a: 0.42, b: 0.55 },
      { band: "γ", a: 0.22, b: 0.25 },
    ];
    return (
      <svg viewBox="0 0 300 170" className="h-full w-full" aria-hidden="true">
        {[40, 75, 110, 145].map((y) => (
          <line key={y} x1="28" x2="285" y1={y} y2={y} className="stroke-line" strokeWidth="1" />
        ))}
        {bars.map((b, i) => {
          const x = 42 + i * 50;
          return (
            <g key={b.band}>
              <rect x={x} y={145 - b.a * 100} width="16" height={b.a * 100} rx="2" className="fill-accent" opacity="0.85">
                <animate attributeName="height" values={`${b.a * 100};${b.a * 88};${b.a * 100}`} dur={`${3 + i * 0.4}s`} repeatCount="indefinite" />
                <animate attributeName="y" values={`${145 - b.a * 100};${145 - b.a * 88};${145 - b.a * 100}`} dur={`${3 + i * 0.4}s`} repeatCount="indefinite" />
              </rect>
              <rect x={x + 18} y={145 - b.b * 100} width="16" height={b.b * 100} rx="2" className="fill-muted" opacity="0.35" />
              <text x={x + 17} y="162" textAnchor="middle" className="fill-muted" fontSize="12">{b.band}</text>
            </g>
          );
        })}
        <g fontSize="10" className="fill-muted">
          <rect x="190" y="14" width="8" height="8" rx="1.5" className="fill-accent" />
          <text x="202" y="21">MDD</text>
          <rect x="235" y="14" width="8" height="8" rx="1.5" className="fill-muted" opacity="0.4" />
          <text x="247" y="21">Control</text>
        </g>
      </svg>
    );
  }

  if (kind === "concepts") {
    // latent space: activations cloud, concept vector vs random directions
    const dots = Array.from({ length: 46 }, (_, i) => {
      const a = (i * 137.5 * Math.PI) / 180;
      const r = 18 + ((i * 29) % 52);
      return { x: 150 + Math.cos(a) * r * 1.5, y: 88 + Math.sin(a) * r * 0.85, hi: i % 3 === 0 };
    });
    return (
      <svg viewBox="0 0 300 170" className="h-full w-full" aria-hidden="true">
        <defs>
          <marker id="arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" className="fill-blue" />
          </marker>
          <marker id="arr-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" className="fill-muted" opacity="0.5" />
          </marker>
        </defs>
        {dots.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r="2.6" className={d.hi ? "fill-blue" : "fill-muted"} opacity={d.hi ? 0.75 : 0.28} />
        ))}
        {[[-0.9, -0.5], [0.4, 0.9], [-0.3, 0.95]].map(([dx, dy], i) => (
          <line key={i} x1="150" y1="88" x2={150 + dx * 70} y2={88 + dy * 55} className="stroke-muted" strokeOpacity="0.45" strokeDasharray="3 3" markerEnd="url(#arr-muted)" />
        ))}
        <line x1="150" y1="88" x2="250" y2="36" className="stroke-blue" strokeWidth="2" markerEnd="url(#arr-blue)">
          <animate attributeName="x2" values="250;256;250" dur="4s" repeatCount="indefinite" />
        </line>
        <text x="200" y="28" fontSize="11" className="fill-blue" fontWeight="600">CAV: frontal α asymmetry</text>
        <text x="40" y="160" fontSize="10" className="fill-muted">random directions</text>
      </svg>
    );
  }

  // headset: clinical 19 channels → portable subset (schematic only)
  const ring = Array.from({ length: 19 }, (_, i) => {
    const a = (i / 19) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 ? 34 : 52;
    return { x: Math.cos(a) * r, y: Math.sin(a) * r, keep: i % 2 === 0 };
  });
  return (
    <svg viewBox="0 0 300 170" className="h-full w-full" aria-hidden="true">
      {[{ cx: 82, all: true, label: "19 ch · clinical" }, { cx: 218, all: false, label: "10 ch · 128 Hz" }].map((h) => (
        <g key={h.label}>
          <ellipse cx={h.cx} cy="82" rx="62" ry="64" fill="none" className="stroke-line" strokeWidth="1.5" />
          <path d={`M${h.cx - 8} 19 L${h.cx} 9 L${h.cx + 8} 19`} fill="none" className="stroke-line" strokeWidth="1.5" />
          {ring.map((p, i) =>
            h.all || p.keep ? (
              <circle key={i} cx={h.cx + p.x} cy={82 + p.y} r="4" className={h.all ? "fill-muted" : "fill-gold"} opacity={h.all ? 0.4 : 0.9} />
            ) : (
              <circle key={i} cx={h.cx + p.x} cy={82 + p.y} r="3.5" fill="none" className="stroke-line" />
            ),
          )}
          <text x={h.cx} y="164" textAnchor="middle" fontSize="11" className={h.all ? "fill-muted" : "fill-gold"} fontWeight="600">
            {h.label}
          </text>
        </g>
      ))}
      <path d="M140 82 L160 82" className="stroke-gold" strokeWidth="1.5" />
      <path d="M155 77 L161 82 L155 87" fill="none" className="stroke-gold" strokeWidth="1.5" />
    </svg>
  );
}
