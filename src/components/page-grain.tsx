"use client";
import { useEffect, useRef } from "react";

// Two narrow, seamless strips share one scroll offset for the whole page.
// Draw just one period per side and reuse it while the page moves.
export function PageGrain() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current!;
    const strips = root.querySelectorAll("canvas");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let period = 0;
    let frame = 0;
    function paint() {
      const width = root.clientWidth;
      if (!width) return;
      const step = Math.max(3, Math.min(7, Math.round(width / 225)));
      const columns = Math.ceil(Math.min(width * 0.15, 320) / step);
      const rows = Math.ceil((root.clientHeight * 1.25) / step);
      period = rows * step;
      const ratio = Math.min(2, Math.ceil(devicePixelRatio));
      const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
      strips.forEach((canvas, side) => {
        canvas.width = columns * step * ratio;
        canvas.height = period * 2 * ratio;
        canvas.style.width = columns * step + "px";
        canvas.style.height = period * 2 + "px";
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.scale(ratio, ratio);
        ctx.fillStyle = "#ff571a";
        for (let j = 0; j < rows; j++) {
          const phase = (j / rows + side * 0.49) * Math.PI * 2;
          for (let i = 0; i < columns; i++) {
            const x = i / columns;
            const wave =
              0.5 +
              0.3 * Math.cos(phase + 0.85 * x) +
              0.13 * Math.sin(2 * phase + 2 * x) +
              0.07 * Math.cos(4 * phase - x);
            const intensity = Math.max(
              0,
              Math.min(1, 0.15 + wave * 0.98 - x * 1.24),
            );
            const threshold = (bayer[(j % 4) * 4 + (i % 4)] + 0.5) / 16;
            const alpha = Math.max(
              0,
              Math.min(1, (intensity - threshold) * 4 + 0.38),
            );
            if (!alpha) continue;
            ctx.globalAlpha = alpha * intensity;
            const size = step * (0.35 + 0.65 * intensity);
            const inset = (step - size) * 0.5;
            ctx.fillRect(i * step + inset, j * step + inset, size, size);
          }
        }
        ctx.globalAlpha = 1;
        ctx.drawImage(
          canvas,
          0,
          0,
          canvas.width,
          period * ratio,
          0,
          period,
          columns * step,
          period,
        );
      });
      offset();
    }
    function offset() {
      frame = 0;
      if (!period) return;
      const y = motion.matches ? 0 : (Math.max(scrollY, 0) * 0.32) % period;
      root.style.setProperty("--grain-y", -y + "px");
    }
    function update() {
      if (!frame && period && !motion.matches)
        frame = requestAnimationFrame(offset);
    }
    const size = new ResizeObserver(paint);
    size.observe(root);
    window.addEventListener("scroll", update, { passive: true });
    motion.addEventListener("change", offset);
    return () => {
      size.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      motion.removeEventListener("change", offset);
    };
  }, []);
  return (
    <div className="page-grain" ref={ref} aria-hidden="true">
      <canvas />
      <canvas />
    </div>
  );
}
