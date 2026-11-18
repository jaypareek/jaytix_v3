"use client";
import { useEffect, useRef } from "react";

type P = { x: number; y: number; vx: number; vy: number; hub: boolean };

export default function Constellation() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const css = getComputedStyle(document.documentElement);
    const A = css.getPropertyValue("--color-accent").trim() || "#3dd6c6";
    const B = css.getPropertyValue("--color-accent2").trim() || "#5b8cff";
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const m = { x: -9999, y: -9999 };
    let w = 0, h = 0, raf = 0, ps: P[] = [];

    const resize = () => {
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(95, (w * h) / 13000));
      ps = Array.from({ length: n }, (_, i) => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28, hub: i < 4,
      }));
      if (reduce) draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i];
        if (!reduce) {
          const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy);
          if (d < 140) { p.vx += (dx / d) * 0.012; p.vy += (dy / d) * 0.012; }
          p.vx *= 0.995; p.vy *= 0.995;
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }
        for (let j = i + 1; j < ps.length; j++) {
          const q = ps[j], d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 140) {
            ctx.globalAlpha = (1 - d / 140) * (p.hub || q.hub ? 0.55 : 0.25);
            ctx.strokeStyle = p.hub || q.hub ? A : B;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      for (const p of ps) {
        ctx.fillStyle = p.hub ? A : B;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.hub ? 4 : 1.8, 0, Math.PI * 2); ctx.fill();
        if (p.hub) { ctx.globalAlpha = 0.18; ctx.beginPath(); ctx.arc(p.x, p.y, 12, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1; }
      }
    };
    const loop = () => { draw(); raf = requestAnimationFrame(loop); };
    const move = (e: PointerEvent) => { const r = c.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top; };

    resize();
    window.addEventListener("resize", resize);
    if (!reduce) { window.addEventListener("pointermove", move); raf = requestAnimationFrame(loop); }
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); window.removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" />;
}
