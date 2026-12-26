"use client";

import { useEffect, useRef } from "react";

interface Mote {
  x: number;
  y: number;
  size: number;
  speed: number;
  drift: number;
  phase: number;
  alpha: number;
}

const AREA_PER_MOTE = 22_000;
const MAX_MOTES = 70;

/** Slow gold dust. Stops when off screen, hidden, or when motion is reduced. */
export function GoldDust({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let motes: Mote[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      for (const mote of motes) {
        const flicker = 0.6 + 0.4 * Math.sin(time / 1400 + mote.phase);
        context.globalAlpha = mote.alpha * flicker;
        context.fillStyle = mote.size > 1.3 ? "#f5d77a" : "#d4af37";
        context.beginPath();
        context.arc(mote.x, mote.y, mote.size, 0, Math.PI * 2);
        context.fill();
      }
    };

    const tick = (time: number) => {
      for (const mote of motes) {
        mote.y -= mote.speed;
        mote.x += Math.sin(time / 3200 + mote.phase) * mote.drift;
        if (mote.y < -4) {
          mote.y = height + 4;
          mote.x = Math.random() * width;
        }
      }
      draw(time);
      frame = requestAnimationFrame(tick);
    };

    const update = () => {
      cancelAnimationFrame(frame);
      if (reducedMotion.matches) draw(0);
      else if (visible && !document.hidden) frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      const count = Math.min(MAX_MOTES, Math.round((width * height) / AREA_PER_MOTE));
      motes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 0.4 + Math.random() ** 3 * 1.6,
        speed: 0.05 + Math.random() * 0.18,
        drift: 0.04 + Math.random() * 0.1,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.2 + Math.random() * 0.6,
      }));
      update();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    visibilityObserver.observe(canvas);
    document.addEventListener("visibilitychange", update);
    reducedMotion.addEventListener("change", update);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
