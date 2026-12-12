"use client";
import { useLayoutEffect, useRef, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type SceneAnimation = (
  tl: gsap.core.Timeline,
  node: HTMLElement,
) => void;

// Each instance owns and reverts its timeline, even across a theme or motion change.
export function useScene<T extends HTMLElement>(
  ref: RefObject<T | null>,
  animate: SceneAnimation,
) {
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const node = ref.current!;
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: {
            trigger: node,
            start: "top 82%",
            end: "bottom 5%",
            toggleActions: "play pause resume reset",
          },
        });
        animate(tl, node);
      },
      node,
    );
    return () => media.revert();
  }, [ref, animate]);
}

// Render the square pattern once per size. Only the compositor moves it.
export function SceneField({
  edge,
}: {
  edge:
    | "folder"
    | "sale"
    | "tax"
    | "law"
    | "city"
    | "screen"
    | "footer"
    | "connect";
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    const size = new ResizeObserver(() => {
      const w = el.clientWidth,
        h = el.clientHeight;
      if (!w || !h) return;
      const ratio = Math.min(devicePixelRatio, 2, 2200 / w);
      el.width = Math.round(w * ratio);
      el.height = Math.round(h * ratio);
      ctx.scale(ratio, ratio);
      const phone = w < 760,
        step = Math.max(3.1, Math.min(w / 200, 7));
      ctx.fillStyle = edge === "footer" ? "#ca3905" : "#ff581b";
      for (let x = 0; x < w; x += step) {
        const a = x / w,
          z = 0.048 * Math.sin(6 * a + 1) + 0.022 * Math.sin(12 * a - 0.86);
        for (let y = 0; y < h; y += step) {
          const b = y / h;
          let d: number;
          switch (edge) {
            case "sale":
              d = phone
                ? (a - 0.96 + z) * 7
                : (0.14 - b + z - Math.abs(a - 0.76) * 0.43) * 5;
              break;
            case "tax":
              d = phone
                ? (b - 0.85 + z) * 4.3
                : (b - 0.77 + z - Math.abs(a - 0.84) * 0.92) * 5;
              break;
            case "law":
              d = phone
                ? (0.065 + z - b) * 9
                : (Math.abs(a - 0.5) - 0.43 + 0.06 * Math.cos(8 * b)) * 6.8;
              break;
            case "city":
              d = phone ? -1 : (a - 0.92 + z - b * 0.24) * 5;
              break;
            case "footer":
              d = (b - 0.1 - z) * 5.5;
              break;
            case "screen":
              d =
                (b - 0.49 + z + Math.abs(a - 0.5) * (phone ? 0.17 : 0.49)) *
                2.1;
              break;
            default:
              d = phone
                ? (b - 0.85 + z) * 4.3
                : (a -
                    0.71 +
                    0.078 * Math.sin(7 * b) +
                    z -
                    0.23 * Math.sin(b * Math.PI)) *
                  3.9;
          }
          if (d < -0.18) continue;
          const opacity = Math.min(1, d + 0.18),
            side = step * Math.min(1, Math.max(0, (d + 0.14) * 1.12));
          ctx.globalAlpha = opacity * opacity * 0.89;
          ctx.fillRect(x, y, step + 0.35, step + 0.35);
          ctx.globalAlpha = Math.min(1, opacity * 2.7);
          const inset = (step - side) / 2;
          ctx.fillRect(x + inset, y + inset, side + 0.09, side + 0.09);
        }
      }
    });
    const view = new IntersectionObserver(
      ([entry]) => {
        el.style.animationPlayState = entry.isIntersecting
          ? "running"
          : "paused";
        if (entry.isIntersecting) size.observe(el);
      },
      { rootMargin: "380px" },
    );
    view.observe(el);
    return () => {
      view.disconnect();
      size.disconnect();
    };
  }, [edge]);
  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className={"scene-field field-" + edge}
    />
  );
}
