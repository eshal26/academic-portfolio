"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { LuArrowDown, LuArrowRight, LuArrowUpRight, LuHand } from "react-icons/lu";
import { hero, profile } from "@/data/profile";
import { createScene, MODE_CAPTIONS, type Mode, type SceneHandle } from "./BrainScene";

function useTyped(phrases: string[]) {
  const [text, setText] = useState(phrases[0]);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0, n = 0, deleting = false, timer = 0;
    setText("");
    const step = () => {
      const full = phrases[i];
      if (!deleting) {
        n++;
        setText(full.slice(0, n));
        if (n === full.length) { deleting = true; timer = window.setTimeout(step, 3200); return; }
        timer = window.setTimeout(step, 75);
      } else {
        n--;
        setText(full.slice(0, n));
        if (n === 0) { deleting = false; i = (i + 1) % phrases.length; timer = window.setTimeout(step, 350); return; }
        timer = window.setTimeout(step, 35);
      }
    };
    timer = window.setTimeout(step, 500);
    return () => clearTimeout(timer);
  }, [phrases]);
  return text;
}

export function Hero() {
  const hostRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const anchorRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<SceneHandle | null>(null);
  const [mode, setMode] = useState<Mode>(0);
  const [interacted, setInteracted] = useState(false);
  const pausedUntil = useRef(0);
  const typed = useTyped(hero.typed);

  useEffect(() => {
    const scene = createScene(canvasRef.current!, anchorRef.current!, hostRef.current!);
    sceneRef.current = scene;
    const ro = new ResizeObserver(() => scene.resize());
    ro.observe(hostRef.current!);
    return () => { ro.disconnect(); scene.destroy(); };
  }, []);

  useEffect(() => sceneRef.current?.setMode(mode), [mode]);

  // auto-advance the story unless the visitor picked a line recently
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (Date.now() < pausedUntil.current) return;
      setMode((m) => ((m + 1) % 3) as Mode);
    }, 5200);
    return () => clearInterval(id);
  }, []);

  const pick = (m: Mode) => { setMode(m); pausedUntil.current = Date.now() + 15000; };

  // drag / keyboard rotation
  const drag = useRef<{ x: number; y: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, y: e.clientY };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setInteracted(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x, dy = e.clientY - drag.current.y;
    drag.current = { x: e.clientX, y: e.clientY };
    sceneRef.current?.rotateBy(dx * 0.008, dy * 0.006);
  };
  const onPointerUp = () => (drag.current = null);
  const onKey = useCallback((e: React.KeyboardEvent) => {
    const s = sceneRef.current;
    if (!s) return;
    const map: Record<string, [number, number]> = { ArrowLeft: [-0.25, 0], ArrowRight: [0.25, 0], ArrowUp: [0, -0.15], ArrowDown: [0, 0.15] };
    if (map[e.key]) { e.preventDefault(); s.rotateBy(...map[e.key]); setInteracted(true); }
    if (e.key === "Escape") s.resetView();
  }, []);

  return (
    <section id="home" ref={hostRef} className="relative overflow-hidden">
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid max-w-6xl gap-6 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-4 lg:pb-24 lg:pt-20">
        {/* copy */}
        <div className="relative z-10">
          <h1 className="text-[2.35rem] font-medium leading-[1.06] tracking-[-0.025em] text-fg sm:text-5xl lg:text-[3.6rem]">
            {hero.pre}
            <br />
            <span className="text-accent">
              {typed}
              <span aria-hidden="true" className="caret ml-[2px] inline-block h-[0.95em] w-[2px] translate-y-[0.12em] bg-accent" />
            </span>
            <span className="sr-only">{hero.typed[0]}</span>
            <br />
            <span className="block max-w-[15ch] sm:max-w-none">{hero.post}</span>
          </h1>

          <div className="mt-7 max-w-md">
            <p className="text-lg text-muted">{hero.intro}</p>
            <div role="group" aria-label="What my models do" className="mt-2 flex flex-col items-start gap-1.5">
              {hero.story.map((line, i) => {
                const active = mode === i;
                return (
                  <button
                    key={line}
                    type="button"
                    aria-pressed={active}
                    onClick={() => pick(i as Mode)}
                    className={`relative py-0.5 pl-3.5 text-left text-lg transition-colors duration-300 ${
                      active ? "font-semibold text-accent" : "text-muted/80 hover:text-fg"
                    }`}
                  >
                    <span
                      className={`absolute left-0 top-1 bottom-1 w-[3px] rounded-full bg-accent transition-all duration-300 ${
                        active ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    {line}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href="#research"
              className="inline-flex items-center gap-2.5 rounded-md bg-accent px-5 py-3 text-[0.95rem] font-semibold text-white shadow-sm transition hover:brightness-110 dark:text-bg"
            >
              Explore my research <LuArrowRight size={17} />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[0.95rem] font-semibold text-fg hover:text-accent">
              My GitHub <LuArrowUpRight size={17} />
            </a>
          </div>
          <p className="mt-6 text-sm text-muted">
            {profile.degree} <span className="mx-1.5 text-line">/</span> {profile.institutionShort}
          </p>
        </div>

        {/* brain */}
        <div className="relative z-10 flex flex-col items-center">
          <div
            ref={anchorRef}
            role="button"
            tabIndex={0}
            aria-label="Rotate the 3D brain and EEG montage. Drag or use the arrow keys; Escape restores the starting view."
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onKeyDown={onKey}
            className="aspect-square w-full max-w-[420px] cursor-grab touch-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-accent/40 active:cursor-grabbing"
          />
          <p aria-live="polite" className="mt-1 min-h-[1.25rem] text-center text-[0.8rem] text-muted">
            {MODE_CAPTIONS[mode]}
          </p>
          <span
            className={`mt-2 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/80 px-3 py-1 text-xs text-muted backdrop-blur transition-opacity duration-500 ${
              interacted ? "opacity-0" : "opacity-100"
            }`}
          >
            <LuHand size={13} /> Drag to rotate
          </span>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-sm text-muted transition hover:text-fg lg:inline-flex"
      >
        <LuArrowDown size={17} className="motion-safe:animate-bounce" /> Scroll to discover
      </a>
    </section>
  );
}
