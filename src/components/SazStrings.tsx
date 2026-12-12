"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Pluckable saz strings.
 * Move the pointer (or swipe) across the strings: each one bends with the
 * pointer, snaps free and vibrates. With sound on, every pluck plays a
 * Karplus–Strong string tone tuned to a Hicaz-flavoured saz scale.
 *
 * 7 strings grouped 2 · 2 · 3 like the courses of a bağlama.
 */

type Str = {
  y: number; // rest position (px)
  freq: number; // Hz for audio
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

// Hicaz-ish notes (D Hicaz: D Eb F# G A Bb C) spread low → high
const NOTES = [146.83, 155.56, 185.0, 196.0, 220.0, 233.08, 261.63];
const COLORS = ["#f5a623", "#f5a623", "#f4e6cc", "#f4e6cc", "#19b5a5", "#19b5a5", "#19b5a5"];
// group gaps: 2 · 2 · 3 courses
const LAYOUT = [0, 0.7, 2.2, 2.9, 4.4, 5.1, 5.8];

export function SazStrings({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [soundOn, setSoundOn] = useState(false);
  const soundRef = useRef(false);
  const audioRef = useRef<AudioContext | null>(null);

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
        freq: NOTES[i],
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

    const pluckSound = (freq: number, strength: number) => {
      if (!soundRef.current) return;
      const ac = audioRef.current;
      if (!ac || ac.state !== "running") return;
      // Karplus–Strong: noise burst through a delay line with averaging
      const sr = ac.sampleRate;
      const dur = 2.2;
      const len = Math.floor(sr * dur);
      const buf = ac.createBuffer(1, len, sr);
      const out = buf.getChannelData(0);
      const period = Math.max(2, Math.round(sr / freq));
      const ring = new Float32Array(period);
      for (let i = 0; i < period; i++) ring[i] = Math.random() * 2 - 1;
      let idx = 0;
      const decay = 0.996; // saz-like: bright, fairly long ring
      for (let i = 0; i < len; i++) {
        const next = (idx + 1) % period;
        const v = ring[idx];
        out[i] = v;
        ring[idx] = decay * 0.5 * (v + ring[next]);
        idx = next;
      }
      const src = ac.createBufferSource();
      src.buffer = buf;
      // a little metallic buzz (saz strings are steel) via a peaking filter
      const peak = ac.createBiquadFilter();
      peak.type = "peaking";
      peak.frequency.value = 2400;
      peak.gain.value = 6;
      const gain = ac.createGain();
      gain.gain.value = 0.18 * Math.min(1, 0.4 + strength);
      src.connect(peak).connect(gain).connect(ac.destination);
      src.start();
    };

    const release = (s: Str, strength = 1) => {
      s.grabbed = false;
      s.amp = Math.max(Math.abs(s.disp), 6) * (reduceMotion ? 0 : 1);
      s.phase = s.disp >= 0 ? Math.PI / 2 : -Math.PI / 2;
      pluckSound(s.freq, strength);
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
    if (audioRef.current.state === "suspended") await audioRef.current.resume();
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
