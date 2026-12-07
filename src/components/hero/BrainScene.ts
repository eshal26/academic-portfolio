// Canvas renderer for the hero: a procedural 3D brain point cloud with the
// 19-channel 10–20 EEG montage on top, and EEG-like traces that flow through it.
// No 3D library needed; points are projected by hand.

type V3 = [number, number, number];
export type Mode = 0 | 1 | 2; // 0 = classify, 1 = biomarkers, 2 = portable

type Palette = { fg: string; muted: string; accent: string; blue: string; gold: string; bg: string };

// 10–20 montage in topomap coordinates: u = lateral (right +), v = anterior (front +)
const ELECTRODES: [string, number, number][] = [
  ["Fp1", -0.31, 0.95], ["Fp2", 0.31, 0.95],
  ["F7", -0.81, 0.59], ["F3", -0.4, 0.5], ["Fz", 0, 0.45], ["F4", 0.4, 0.5], ["F8", 0.81, 0.59],
  ["T3", -1, 0], ["C3", -0.5, 0], ["Cz", 0, 0], ["C4", 0.5, 0], ["T4", 1, 0],
  ["T5", -0.81, -0.59], ["P3", -0.4, -0.5], ["Pz", 0, -0.45], ["P4", 0.4, -0.5], ["T6", 0.81, -0.59],
  ["O1", -0.31, -0.95], ["O2", 0.31, -0.95],
];
const HOMOLOGOUS: [string, string][] = [
  ["Fp1", "Fp2"], ["F7", "F8"], ["F3", "F4"], ["T3", "T4"], ["C3", "C4"], ["T5", "T6"], ["P3", "P4"], ["O1", "O2"],
];
const FAA = new Set(["F3", "F4"]);

export const MODE_CAPTIONS = [
  "19-channel 10–20 montage · resting-state EEG",
  "Frontal alpha asymmetry & inter-hemispheric coherence",
  "Consumer-grade setup · 10 channels · 128 Hz",
];

const SIGNAL_LABELS = ["α 8–13 Hz", "θ 4–8 Hz", "β 13–30 Hz", "θ/β", "FAA", "coherence"];

function rng(seed: number) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}
const norm = (v: V3): V3 => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};

type Pt = { p: V3; n: V3; tint: number; phase: number }; // tint: -1 none, 0 accent, 1 blue, 2 gold
type El = { name: string; p: V3; region: number };

function region(u: number, v: number) {
  if (v > 0.3) return 0; // frontal
  if (Math.abs(u) > 0.7 || v < -0.75) return 2; // temporal / occipital
  return 1; // central / parietal
}

function buildElectrodes(): El[] {
  return ELECTRODES.map(([name, u, v]) => {
    const d = Math.min(1, Math.hypot(u, v));
    const ang = d * (Math.PI / 2) * 0.93;
    const az = Math.atan2(v, u);
    const dir: V3 = [Math.sin(ang) * Math.cos(az), Math.cos(ang), Math.sin(ang) * Math.sin(az)];
    return { name, region: region(u, v), p: [dir[0] * 0.98, dir[1] * 0.66 + 0.04, dir[2] * 0.95] };
  });
}

function buildBrain(perHemi: number, els: El[]): Pt[] {
  const r = rng(11);
  const pts: Pt[] = [];
  for (const side of [-1, 1]) {
    for (let i = 0; i < perHemi; i++) {
      const k = i + 0.5;
      const phi = Math.acos(1 - (2 * k) / perHemi);
      const th = Math.PI * (1 + Math.sqrt(5)) * k;
      let x = Math.sin(phi) * Math.cos(th);
      let y = Math.cos(phi);
      const z = Math.sin(phi) * Math.sin(th);
      if (x * side < 0) x *= 0.22; // flat medial wall
      if (y < 0) y *= 0.62; // flatter base
      // temporal lobe: push lower-lateral-front outward
      const temporal = Math.max(0, -y) * Math.max(0, x * side) * Math.max(0, z + 0.2);
      // gyri / sulci
      const g =
        1 +
        0.045 * Math.sin(8 * x + 3 * z + side) * Math.cos(7 * y + 2.5 * z) +
        0.03 * Math.sin(14 * z + 5 * y) +
        0.02 * Math.cos(19 * y - 6 * x);
      const p: V3 = [
        (x * 0.42 + temporal * 0.18 * side) * g + side * 0.46,
        y * 0.56 * g + 0.02 - (z < -0.6 ? 0.04 : 0),
        z * 0.86 * g,
      ];
      const n = norm([x / 0.42, y / 0.56, z / 0.86]);

      // tint points near electrodes by region, like a sparse activity map
      let best = 9, bestRegion = 1;
      for (const e of els) {
        const d = Math.hypot(p[0] - e.p[0], p[1] - e.p[1], p[2] - e.p[2]);
        if (d < best) { best = d; bestRegion = e.region; }
      }
      const tint = best < 0.42 && r() < 0.42 ? bestRegion : -1;
      pts.push({ p, n, tint, phase: r() * Math.PI * 2 });
    }
  }
  return pts;
}

function readPalette(): Palette {
  const s = getComputedStyle(document.documentElement);
  const g = (n: string) => s.getPropertyValue(n).trim();
  return { fg: g("--fg"), muted: g("--muted"), accent: g("--accent"), blue: g("--blue"), gold: g("--gold"), bg: g("--bg") };
}

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
const rgba = (c: [number, number, number], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a.toFixed(3)})`;

export type SceneHandle = {
  setMode(m: Mode): void;
  rotateBy(dYaw: number, dPitch: number): void;
  resetView(): void;
  resize(): void;
  destroy(): void;
};

export function createScene(canvas: HTMLCanvasElement, anchor: HTMLElement, host: HTMLElement): SceneHandle {
  const ctx = canvas.getContext("2d")!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const els = buildElectrodes();
  const byName = new Map(els.map((e) => [e.name, e]));
  const small = window.innerWidth < 640;
  const pts = buildBrain(small ? 1100 : 1700, els);
  const network: [El, El][] = [];
  for (let i = 0; i < els.length; i++)
    for (let j = i + 1; j < els.length; j++) {
      const [, ui, vi] = ELECTRODES[i];
      const [, uj, vj] = ELECTRODES[j];
      if (Math.hypot(ui - uj, vi - vj) < 0.56) network.push([els[i], els[j]]);
    }

  let pal = readPalette();
  let cols = {
    fg: hexToRgb(pal.fg), muted: hexToRgb(pal.muted), accent: hexToRgb(pal.accent),
    blue: hexToRgb(pal.blue), gold: hexToRgb(pal.gold),
  };
  const refreshPalette = () => {
    pal = readPalette();
    cols = { fg: hexToRgb(pal.fg), muted: hexToRgb(pal.muted), accent: hexToRgb(pal.accent), blue: hexToRgb(pal.blue), gold: hexToRgb(pal.gold) };
    if (reduced) draw(performance.now());
  };
  const themeObs = new MutationObserver(refreshPalette);
  themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style"] });

  const HOME = { yaw: -0.62, pitch: 0.42 };
  let yaw = HOME.yaw, pitch = HOME.pitch, targetYaw = yaw, targetPitch = pitch;
  let mode: Mode = 0;
  let modeT = 1; // 0→1 transition progress
  let W = 0, H = 0, dpr = 1, cx = 0, cy = 0, R = 0;

  const resize = () => {
    const hb = host.getBoundingClientRect();
    const ab = anchor.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = hb.width; H = hb.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    canvas.style.width = `${W}px`; canvas.style.height = `${H}px`;
    cx = ab.left - hb.left + ab.width / 2;
    cy = ab.top - hb.top + ab.height / 2;
    R = Math.min(ab.width, ab.height) * 0.62;
    if (reduced) draw(performance.now());
  };

  const tintColor = (t: number) => (t === 0 ? cols.accent : t === 1 ? cols.blue : cols.gold);

  function project(p: V3) {
    const cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    // yaw around Y, then pitch around X
    const x1 = p[0] * cyw + p[2] * syw;
    const z1 = -p[0] * syw + p[2] * cyw;
    const y2 = p[1] * cp - z1 * sp;
    const z2 = p[1] * sp + z1 * cp;
    const f = 3.4 / (3.4 - z2);
    return { x: cx + x1 * R * f, y: cy - y2 * R * f, z: z2, f };
  }
  function rotN(n: V3) {
    const cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const x1 = n[0] * cyw + n[2] * syw;
    const z1 = -n[0] * syw + n[2] * cyw;
    return [x1, n[1] * cp - z1 * sp, n[1] * sp + z1 * cp] as V3;
  }

  // ---------- signals ----------
  const N_SIG = small ? 5 : 7;
  const sigColor = (i: number) => [cols.accent, cols.blue, cols.gold][i % 3];
  function signalY(i: number, x: number, t: number) {
    const s0 = H * (0.14 + (0.62 * i) / (N_SIG - 1));
    const s1 = H * (0.22 + (0.6 * ((i * 3) % N_SIG)) / (N_SIG - 1));
    const lin = s0 + (s1 - s0) * (x / W);
    const w = Math.exp(-(((x - cx) / (R * 1.7)) ** 2));
    const conv = cy + (i - (N_SIG - 1) / 2) * R * 0.09;
    const base = lin + (conv - lin) * w;
    const amp = (4 + (i % 3) * 2) * (1 - w * 0.6);
    const wig =
      Math.sin(x * 0.045 - t * 1.7 + i) * 0.6 +
      Math.sin(x * 0.11 - t * 2.9 + i * 2.1) * 0.3 +
      Math.sin(x * 0.27 - t * 4.3 + i * 0.7) * 0.15;
    return { y: base + wig * amp, w };
  }

  function drawSignals(t: number) {
    const portable = mode === 2 ? modeT : 1;
    for (let i = 0; i < N_SIG; i++) {
      const c = sigColor(i);
      const sampled = mode === 2;
      if (!sampled) {
        ctx.beginPath();
        for (let x = -10; x <= W + 10; x += 4) {
          const { y } = signalY(i, x, t);
          x === -10 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = rgba(c, 0.22);
        ctx.lineWidth = 1;
        ctx.stroke();
      } else {
        // discrete samples: the 128 Hz portable recording
        for (let x = 0; x <= W; x += 11) {
          const { y, w } = signalY(i, x, t);
          ctx.fillStyle = rgba(c, 0.38 * (1 - w * 0.5) * portable);
          ctx.fillRect(x - 1, y - 1, 2.2, 2.2);
        }
      }
      // travelling pulse
      if (!reduced) {
        const px = ((t * 70 + i * 173) % (W + 200)) - 100;
        const { y } = signalY(i, px, t);
        const g = ctx.createRadialGradient(px, y, 0, px, y, 9);
        g.addColorStop(0, rgba(c, 0.55));
        g.addColorStop(1, rgba(c, 0));
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(px, y, 9, 0, Math.PI * 2); ctx.fill();
      }
    }
    // drifting band labels
    if (!small) {
      ctx.font = "500 11px system-ui, sans-serif";
      SIGNAL_LABELS.forEach((label, k) => {
        const i = (k * 2 + 1) % N_SIG;
        const span = W + 160;
        const x = ((t * 18 + k * (span / SIGNAL_LABELS.length)) % span) - 80;
        const { y, w } = signalY(i, x, t);
        const edge = Math.min(1, x / 120, (W - x) / 120);
        const a = Math.max(0, edge) * (1 - w) * 0.55;
        if (a <= 0.01) return;
        ctx.fillStyle = rgba(sigColor(i), a);
        ctx.fillText(label, x, y - 8);
      });
    }
  }

  // ---------- brain ----------
  function drawBrain(t: number) {
    const light = norm([-0.35, 0.65, 0.68]);
    const proj = pts.map((pt) => {
      const pr = project(pt.p);
      const n = rotN(pt.n);
      const lam = Math.max(0, n[0] * light[0] + n[1] * light[1] + n[2] * light[2]);
      return { pt, pr, facing: n[2], lam };
    });
    proj.sort((a, b) => a.pr.z - b.pr.z);

    for (const { pt, pr, facing, lam } of proj) {
      const back = facing < 0;
      let a = back ? 0.1 : 0.25 + lam * 0.55;
      let c = cols.muted;
      let rad = (back ? 0.9 : 1.15 + lam * 0.6) * pr.f;
      if (pt.tint >= 0) {
        let strength = 1;
        if (mode === 1) strength = pt.tint === 0 ? 1 : 0.35;
        if (mode === 2) strength = pt.tint === 1 ? 0.9 : 0.4;
        const pulse = reduced ? 1 : 0.75 + 0.25 * Math.sin(t * 2.2 + pt.phase);
        c = tintColor(pt.tint);
        a = (back ? 0.14 : 0.45 + lam * 0.45) * strength * pulse;
        rad *= 1.25;
      }
      ctx.fillStyle = rgba(c, a);
      ctx.beginPath();
      ctx.arc(pr.x, pr.y, rad, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawMontage(t: number) {
    const proj = new Map(els.map((e) => [e.name, { e, pr: project(e.p), facing: rotN(norm(e.p))[2] }]));
    const ease = modeT * modeT * (3 - 2 * modeT);

    // edges
    ctx.lineWidth = 1;
    if (mode === 0) {
      for (const [a, b] of network) {
        const A = proj.get(a.name)!, B = proj.get(b.name)!;
        const vis = Math.min(A.facing, B.facing) > -0.15 ? 1 : 0.25;
        ctx.strokeStyle = rgba(cols.accent, 0.32 * vis * ease);
        ctx.beginPath(); ctx.moveTo(A.pr.x, A.pr.y); ctx.lineTo(B.pr.x, B.pr.y); ctx.stroke();
      }
    } else if (mode === 1) {
      HOMOLOGOUS.forEach(([a, b], k) => {
        const A = proj.get(a)!, B = proj.get(b)!;
        const mx = (A.pr.x + B.pr.x) / 2, my = (A.pr.y + B.pr.y) / 2 - R * 0.18;
        const isFAA = FAA.has(a);
        const c = isFAA ? cols.accent : cols.gold;
        ctx.strokeStyle = rgba(c, (isFAA ? 0.85 : 0.5) * ease);
        ctx.lineWidth = isFAA ? 1.8 : 1.1;
        ctx.setLineDash(isFAA ? [] : [3, 3]);
        ctx.beginPath(); ctx.moveTo(A.pr.x, A.pr.y); ctx.quadraticCurveTo(mx, my, B.pr.x, B.pr.y); ctx.stroke();
        ctx.setLineDash([]);
        if (!reduced) {
          const s = (t * 0.45 + k * 0.13) % 1;
          const qx = (1 - s) ** 2 * A.pr.x + 2 * (1 - s) * s * mx + s * s * B.pr.x;
          const qy = (1 - s) ** 2 * A.pr.y + 2 * (1 - s) * s * my + s * s * B.pr.y;
          ctx.fillStyle = rgba(c, 0.9 * ease);
          ctx.beginPath(); ctx.arc(qx, qy, 1.8, 0, Math.PI * 2); ctx.fill();
        }
      });
      ctx.lineWidth = 1;
    }

    // electrodes, back to front
    const order = [...proj.values()].sort((a, b) => a.pr.z - b.pr.z);
    for (const { e, pr, facing } of order) {
      const vis = facing > -0.1 ? 1 : 0.3;
      let r = 3.4 * pr.f;
      let fill = cols.accent, alpha = 0.9;
      if (mode === 0) {
        fill = tintColor(e.region);
        if (!reduced) r *= 1 + 0.12 * Math.sin(t * 3 + e.p[0] * 5 + e.p[2] * 3);
      } else if (mode === 1) {
        const hl = FAA.has(e.name);
        fill = hl ? cols.accent : cols.gold;
        alpha = hl ? 1 : 0.55;
        if (hl) r *= 1.5;
      } else {
        fill = cols.blue;
        alpha = 0.55;
      }
      // halo ring
      ctx.strokeStyle = rgba(fill, 0.35 * vis);
      ctx.beginPath(); ctx.arc(pr.x, pr.y, r + 2.6, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = rgba(fill, alpha * vis);
      ctx.beginPath(); ctx.arc(pr.x, pr.y, r, 0, Math.PI * 2); ctx.fill();

      if (mode === 1 && FAA.has(e.name) && facing > -0.2) {
        ctx.font = "600 11px system-ui, sans-serif";
        ctx.fillStyle = rgba(cols.accent, ease);
        ctx.fillText(e.name, pr.x + r + 5, pr.y + 4);
      }
    }
  }

  function draw(now: number) {
    const t = now / 1000;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    drawSignals(t);
    drawBrain(t);
    drawMontage(t);
  }

  // ---------- loop ----------
  let raf = 0, last = performance.now(), visible = true, dragging = false, dragTimer = 0;
  const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting));
  io.observe(host);

  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!visible) return;
    if (!dragging) targetYaw += dt * 0.12;
    yaw += (targetYaw - yaw) * Math.min(1, dt * 6);
    pitch += (targetPitch - pitch) * Math.min(1, dt * 6);
    modeT = Math.min(1, modeT + dt * 2.2);
    draw(now);
  };

  resize();
  if (reduced) draw(performance.now());
  else raf = requestAnimationFrame(tick);

  const redrawIfStatic = () => {
    if (reduced) { yaw = targetYaw; pitch = targetPitch; modeT = 1; draw(performance.now()); }
  };

  return {
    setMode(m) { if (m !== mode) { mode = m; modeT = 0; } redrawIfStatic(); },
    rotateBy(dy, dp) {
      dragging = true;
      targetYaw += dy;
      targetPitch = Math.max(-0.4, Math.min(1.2, targetPitch + dp));
      clearTimeout(dragTimer);
      dragTimer = window.setTimeout(() => (dragging = false), 1200);
      redrawIfStatic();
    },
    resetView() {
      // keep the auto-rotation phase continuous: snap to the nearest equivalent angle
      const k = Math.round((targetYaw - HOME.yaw) / (Math.PI * 2));
      targetYaw = HOME.yaw + k * Math.PI * 2;
      targetPitch = HOME.pitch;
      redrawIfStatic();
    },
    resize,
    destroy() { cancelAnimationFrame(raf); clearTimeout(dragTimer); io.disconnect(); themeObs.disconnect(); },
  };
}
