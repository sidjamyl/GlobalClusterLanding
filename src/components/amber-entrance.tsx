"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ClusterSymbol } from "./cluster-symbol";

export function AmberEntrance() {
  const slot = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const anchor = slot.current;
    const hero = anchor?.closest<HTMLElement>(".landing-hero");
    if (!anchor || !hero) return;
    hero.dataset.entranceReady = "";
    if (window.scrollY > 24 || location.hash) return;

    gsap.registerPlugin(DrawSVGPlugin);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const symbol = anchor.querySelector<HTMLElement>(".hero-symbol")!;
      const box = anchor.getBoundingClientRect();
      // Keep the first junction under the same point as the vector contracts into the title.
      const originX = (61 - 20) / 162;
      const originY = (81 - 18) / 98;
      const scale = Math.min(innerWidth * .54, innerHeight * .54, 390) / box.width;
      hero.dataset.drawing = "";
      const tl = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: () => { delete hero.dataset.drawing; } });
      tl.set(symbol, {
        transformOrigin: `${originX * 100}% ${originY * 100}%`,
        scale, x: innerWidth / 2 - box.left - box.width * originX,
        y: innerHeight / 2 - box.top - box.height * originY,
      });
      const seed = symbol.querySelector("circle")!;
      tl.from(seed, { attr: { r: 1.8 }, duration: .27 }, 0);
      for (let depth = 0; depth <= 4; depth++) {
        const start = .18 + depth * .145;
        tl.from(symbol.querySelectorAll(`path[data-depth="${depth}"]`),
          { drawSVG: "0%", duration: .22, ease: "power1.inOut" }, start);
        tl.from(symbol.querySelectorAll(`circle[data-depth="${depth}"]`),
          { attr: { r: 0 }, duration: .18 }, start + .16);
      }
      tl.to(symbol, { x: 0, y: 0, scale: 1, duration: .83, ease: "power3.inOut", clearProps: "transform,transformOrigin" }, 1.1)
        .from(hero.querySelectorAll(".hero-word"), { yPercent: 105, duration: .72, stagger: .055 }, 1.37)
        .from(hero.querySelectorAll("[data-hero-reveal]"), { opacity: 0, y: 12, duration: .55, stagger: .08 }, 1.54)
        .from(hero.querySelector(".hero-tide"), { yPercent: 60, opacity: 0, duration: 1 }, 1.06);

      const finish = () => tl.progress(1);
      const onScroll = () => { if (window.scrollY > 24) finish(); };
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", finish);
      hero.addEventListener("focusin", finish);
      return () => {
        delete hero.dataset.drawing;
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", finish);
        hero.removeEventListener("focusin", finish);
      };
    });
    return () => media.revert();
  }, []);

  return <span className="hero-symbol-slot" ref={slot} aria-hidden="true">
    <span className="hero-symbol"><ClusterSymbol /></span>
  </span>;
}
