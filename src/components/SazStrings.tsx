"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Pluckable saz strings.
 * Move the pointer across the strings (or tap them): each one bends with the
 * pointer, snaps free and vibrates. With sound on, every pluck plays a real
 * electric saz note.
 *
 * 7 strings grouped 2 · 2 · 3 like the courses of a bağlama.
 */

type Str = {
  y: number; // rest position (px)
  note: number; // index into NOTES
  color: string;
  thick: number;
  // dynamic state
  grabbed: boolean;
  grabX: number;
  disp: number; // current displacement at the pluck point
  amp: number; // vibration amplitude
  phase: number;
  px: number; // pluck x position (px)
  omega: number; // visual vibration speed
};

/**
 * Real electric saz plucks (public/audio). Each string plays one of three
 * recorded notes, pitched up a few semitones where needed.
 * Scale: Bb minor / Kürdi — Bb C# Eb F F# Ab Bb (low → high).
 */
const SAMPLES = {
  as3: "/audio/saz-as3.mp3",
  ds4: "/audio/saz-ds4.mp3",
  fs4: "/audio/saz-fs4.mp3",
} as const;
type SampleKey = keyof typeof SAMPLES;
const NOTES: { sample: SampleKey; semitones: number }[] = [
  { sample: "as3", semitones: 0 }, // Bb3
  { sample: "as3", semitones: 3 }, // C#4
  { sample: "ds4", semitones: 0 }, // Eb4
  { sample: "ds4", semitones: 2 }, // F4
  { sample: "fs4", semitones: 0 }, // F#4
  { sample: "fs4", semitones: 2 }, // Ab4
  { sample: "fs4", semitones: 4 }, // Bb4
];
const COLORS = ["#f5a623", "#f5a623", "#f4e6cc", "#f4e6cc", "#19b5a5", "#19b5a5", "#19b5a5"];
// group gaps: 2 · 2 · 3 courses
const LAYOUT = [0, 0.7, 2.2, 2.9, 4.4, 5.1, 5.8];

export function SazStrings({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [soundOn, setSoundOn] = useState(false);
  const soundRef = useRef(false);
  const audioRef = useRef<AudioContext | null>(null);
  const buffersRef = useRef<Partial<Record<SampleKey, AudioBuffer>>>({});

  useEffect(() => {
    soundRef.current = soundOn;
  }, [soundOn]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0;
    let H = 0;
    let dpr = 1;
    let strings: Str[] = [];
    let raf = 0;
    let visible = true;
    const pointer = { x: -1, y: -1, prevY: -1, active: false };

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = rect.width;
      H = rect.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const span = LAYOUT[LAYOUT.length - 1];
      const top = H * 0.16;
      const usable = H * 0.68;
      strings = LAYOUT.map((l, i) => ({
        y: top + (l / span) * usable,
        note: i,
        color: COLORS[i],
        thick: 2.6 - i * 0.22,
        grabbed: false,
        grabX: 0,
        disp: 0,
        amp: 0,
        phase: 0,
        px: W / 2,
        omega: 0.55 + i * 0.06,
      }));
    };

    const pluckSound = (note: number, strength: number) => {
      if (!soundRef.current) return;
      const ac = audioRef.current;
      const buffers = buffersRef.current;
      if (!ac || ac.state !== "running") return;
      const { sample, semitones } = NOTES[note];
      const buf = buffers[sample];
      if (!buf) return;
      const src = ac.createBufferSource();
      src.buffer = buf;
      src.playbackRate.value = Math.pow(2, semitones / 12) * (1 + (Math.random() - 0.5) * 0.004);
      const gain = ac.createGain();
      gain.gain.value = 0.35 + 0.55 * Math.min(1, strength);
      src.connect(gain).connect(ac.destination);
      src.start();
    };

    const release = (s: Str, strength = 1) => {
      s.grabbed = false;
      s.amp = Math.max(Math.abs(s.disp), 6) * (reduceMotion ? 0 : 1);
      s.phase = s.disp >= 0 ? Math.PI / 2 : -Math.PI / 2;
      pluckSound(s.note, strength);
    };

    const step = () => {
      ctx.clearRect(0, 0, W, H);
      const grabLimit = Math.min(46, H * 0.06);

      for (const s of strings) {
        // pointer interaction
        if (pointer.active && pointer.prevY >= 0) {
          const crossedDown = pointer.prevY < s.y && pointer.y >= s.y;
          const crossedUp = pointer.prevY > s.y && pointer.y <= s.y;
          if (!s.grabbed && (crossedDown || crossedUp)) {
            s.grabbed = true;
            s.px = Math.max(W * 0.08, Math.min(W * 0.92, pointer.x));
            s.amp = 0;
          }
        }
        if (s.grabbed) {
          s.px = Math.max(W * 0.08, Math.min(W * 0.92, pointer.x));
          s.disp = pointer.y - s.y;
          if (!pointer.active || Math.abs(s.disp) > grabLimit) {
            s.disp = Math.max(-grabLimit, Math.min(grabLimit, s.disp));
            release(s, Math.abs(s.disp) / grabLimit);
          }
        } else if (s.amp > 0.05) {
          s.phase += s.omega;
          s.amp *= 0.955;
          s.disp = s.amp * Math.sin(s.phase);
        } else {
          s.amp = 0;
          s.disp = 0;
        }

        // draw: two quadratic segments through the pluck point
        const vib = s.grabbed ? 0 : s.disp;
        const d = s.grabbed ? s.disp : vib;
        ctx.beginPath();
        ctx.moveTo(0, s.y);
        if (Math.abs(d) < 0.01) {
          ctx.lineTo(W, s.y);
        } else {
          // soft curve so the whole string sways, peak at pluck point
          ctx.quadraticCurveTo(s.px * 0.5, s.y + d * 0.9, s.px, s.y + d);
          ctx.quadraticCurveTo(s.px + (W - s.px) * 0.5, s.y + d * 0.9, W, s.y);
        }
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.thick;
        ctx.globalAlpha = 0.9;
        ctx.shadowColor = s.color;
        ctx.shadowBlur = Math.min(18, Math.abs(d) * 0.8);
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
      }

      pointer.prevY = pointer.active ? pointer.y : -1;
      if (visible) raf = requestAnimationFrame(step);
    };

    const toLocal = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onMove = (e: PointerEvent) => {
      const p = toLocal(e);
      if (!pointer.active) pointer.prevY = p.y;
      pointer.x = p.x;
      pointer.y = p.y;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
      for (const s of strings) if (s.grabbed) release(s, 0.6);
    };
    // tap/click on a string plucks it directly (also unlocks audio on mobile)
    const onDown = (e: PointerEvent) => {
      const p = toLocal(e);
      let best: Str | null = null;
      let bestD = 28;
      for (const s of strings) {
        const dd = Math.abs(s.y - p.y);
        if (dd < bestD) {
          bestD = dd;
          best = s;
        }
      }
      if (best) {
        best.px = p.x;
        best.disp = (p.y <= best.y ? 1 : -1) * 22;
        release(best, 0.8);
      }
    };

    build();
    raf = requestAnimationFrame(step);

    const ro = new ResizeObserver(build);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was) raf = requestAnimationFrame(step);
    });
    io.observe(canvas);

    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointercancel", onLeave);
    canvas.addEventListener("pointerup", (e) => {
      if (e.pointerType !== "mouse") onLeave();
    });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointercancel", onLeave);
    };
  }, []);

  const toggleSound = async () => {
    if (!audioRef.current) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioRef.current = new AC();
    }
    const ac = audioRef.current;
    if (ac.state === "suspended") await ac.resume();
    if (Object.keys(buffersRef.current).length === 0) {
      await Promise.all(
        (Object.keys(SAMPLES) as SampleKey[]).map(async (k) => {
          try {
            const res = await fetch(SAMPLES[k]);
            buffersRef.current[k] = await ac.decodeAudioData(await res.arrayBuffer());
          } catch (err) {
            console.error("[saz] could not load sample", k, err);
          }
        })
      );
    }
    setSoundOn((v) => !v);
  };

  return (
    <div className={`saz ${className}`}>
      <canvas ref={canvasRef} className="saz__canvas" aria-hidden="true" />
      <button
        type="button"
        className="saz__sound"
        onClick={toggleSound}
        aria-pressed={soundOn}
      >
        <span className="saz__sound-dot" data-on={soundOn} />
        {soundOn ? "Sound on — pluck away" : "Turn sound on"}
      </button>
    </div>
  );
}
