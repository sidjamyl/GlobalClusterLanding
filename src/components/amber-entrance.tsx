"use client";

import { useId, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { Flip } from "gsap/Flip";

const nodes = [
  [61, 81, 11], [86, 55, 8], [52, 37, 8], [28, 67, 7],
  [44, 107, 6], [87, 99, 9], [127, 88, 11], [127, 46, 8],
  [101, 26, 6], [154, 61, 4], [174, 44, 7], [173, 89, 5], [149, 107, 7],
] as const;
const connections = [
  [0, 1, .06], [1, 2, .22], [1, 8, .22], [0, 3, .24], [0, 4, .27],
  [0, 5, .31], [8, 7, .39], [1, 6, .39], [5, 6, .48], [7, 6, .53],
  [7, 9, .55], [6, 12, .59], [9, 10, .70], [9, 11, .70],
] as const;

export function AmberEntrance() {
  const logo = useRef<SVGSVGElement>(null);
  const maskId = useId();

  useLayoutEffect(() => {
    const symbol = logo.current;
    const hero = symbol?.closest(".landing-hero");
    if (!symbol || !hero || window.scrollY > 24) return;

    gsap.registerPlugin(DrawSVGPlugin, Flip);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const paths = symbol.querySelectorAll("path");
      const dots = symbol.querySelectorAll("circle");
      const copy = hero.querySelectorAll("[data-hero-reveal]");
      gsap.set(paths, { drawSVG: "0%" });
      gsap.set(dots, { opacity: 0 });
      gsap.set(copy, { opacity: 0 });
      symbol.classList.add("hero-symbol-intro");

      const timeline = gsap.timeline();
      timeline.to(dots[0], { opacity: 1, duration: .12 }, 0);
      connections.forEach(([, target, start], index) => {
        timeline.to(paths[index], { drawSVG: "100%", duration: .16, ease: "power1.inOut" }, start);
        timeline.to(dots[target], { opacity: 1, duration: .09 }, start + .14);
      });
      // Flip moves the same symbol from its viewport position into the headline.
      timeline.add(() => {
        const state = Flip.getState(symbol);
        symbol.classList.remove("hero-symbol-intro");
        Flip.from(state, { duration: .48, scale: true, ease: "power3.inOut" });
      }, .92);
      timeline.to(copy, { opacity: 1, duration: .42, clearProps: "opacity" }, .98);
      return () => {
        Flip.killFlipsOf(symbol);
        symbol.classList.remove("hero-symbol-intro");
      };
    }, hero);
    return () => media.revert();
  }, []);

  return (
    <span className="hero-symbol-slot" aria-hidden="true">
      <svg ref={logo} className="hero-symbol" viewBox="21 19 161 97">
        <defs>
          <mask id={maskId}>
            {connections.map(([from, to], index) => (
              <path key={index} d={`M${nodes[from][0]} ${nodes[from][1]}L${nodes[to][0]} ${nodes[to][1]}`} stroke="white" strokeWidth="9" strokeLinecap="round" />
            ))}
            {nodes.map(([cx, cy, r]) => <circle key={cx + ":" + cy} cx={cx} cy={cy} r={r + 2} fill="white" />)}
          </mask>
        </defs>
        <image href="/wp-content/uploads/2022/12/logo_globalcluster.png" width="200" height="200" mask={`url(#${maskId})`} />
      </svg>
    </span>
  );
}
