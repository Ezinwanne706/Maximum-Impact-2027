"use client";
import { useEffect, useRef } from "react";

export default function Streaks() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, x = c.getContext("2d")!;
    const W = (c.width = innerWidth), H = (c.height = innerHeight);
    const s = Array.from({ length: 70 }, () => [Math.random() * 7, Math.random() * 0.5]);
    let t0: number | undefined, raf = 0;
    const draw = (now: number) => {
      t0 ??= now;
      const t = (now - t0) / 1500;
      x.clearRect(0, 0, W, H);
      if (t >= 1) return;
      x.strokeStyle = `rgba(255,255,255,${1 - t})`;
      x.lineWidth = 2;
      s.forEach(([a, o]) => {
        const r = ((t * 1.6 + o) % 1) * Math.max(W, H), u = Math.cos(a), v = Math.sin(a);
        x.beginPath(); x.moveTo(W / 2 + u * r, H / 2 + v * r); x.lineTo(W / 2 + u * (r + 90), H / 2 + v * (r + 90)); x.stroke();
      });
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} className="fill" />;
}
