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
    // If the CSS fallback has already shown the page, keep it visible.
    const word = hero.querySelector(".hero-word")!;
    const alreadyVisible = getComputedStyle(word).opacity === "1";
    hero.dataset.entranceReady = "";
    const playOnLoad = !alreadyVisible && window.scrollY <= 24 && !location.hash;

    gsap.registerPlugin(DrawSVGPlugin);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const symbol = anchor.querySelector<HTMLElement>(".hero-symbol")!;
      const box = anchor.getBoundingClientRect();
      const width = Math.min(innerWidth * .54, innerHeight * .54, 390);
      const centerX = document.documentElement.clientWidth / 2 - (box.left + box.width / 2);
      const centerY = innerHeight / 2 - (box.top + window.scrollY + box.height / 2);
      // Start on the first junction, then frame the whole drawing before docking.
      const svg = symbol.querySelector("svg")!;
      const seed = svg.querySelector("circle")!;
      const view = svg.viewBox.baseVal;
      const unit = width / view.width;
      const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" }, onComplete: () => { delete hero.dataset.drawing; } });
      tl.set(symbol, {
        // Render the SVG at its actual display size throughout the intro.
        position: "absolute", left: "50%", top: "50%",
        width, height: unit * view.height,
        xPercent: -50, yPercent: -50, force3D: false,
        x: centerX + (view.x + view.width / 2 - seed.cx.baseVal.value) * unit,
        y: centerY + (view.y + view.height / 2 - seed.cy.baseVal.value) * unit,
      }).to(symbol, { x: centerX, y: centerY, force3D: false, duration: .83, ease: "sine.inOut" }, .16);
      tl.from(seed, { attr: { r: 1.8 }, duration: .27 }, 0);
      for (let depth = 0; depth <= 4; depth++) {
        const start = .18 + depth * .145;
        tl.from(symbol.querySelectorAll(`path[data-depth="${depth}"]`),
          { drawSVG: "0%", duration: .22, ease: "power1.inOut" }, start);
        tl.from(symbol.querySelectorAll(`circle[data-depth="${depth}"]`),
          { attr: { r: 0 }, duration: .18 }, start + .16);
      }
      tl.to(symbol, { x: 0, y: 0, width: box.width, height: box.height,
        force3D: false, autoRound: false, duration: .83, ease: "power3.inOut",
        clearProps: "transform,position,left,top,width,height",
       }, 1.24)
        .from(hero.querySelectorAll(".hero-word"), { yPercent: 105, duration: .72, stagger: .055 }, 1.37)
        .from(hero.querySelectorAll("[data-hero-reveal]"), { opacity: 0, y: 12, duration: .55, stagger: .08 }, 1.54)
        .from(hero.querySelector(".hero-tide"), { opacity: 0, duration: 1 }, 1.06);

      const play = () => {
        hero.dataset.drawing = "";
        tl.restart();
      };
      if (playOnLoad) play();
      else tl.progress(1).pause();
      let left = window.scrollY >= hero.offsetHeight;
      const finish = () => {
        if (tl.isActive()) tl.progress(1).pause();
      };
      const onScroll = () => {
        if (window.scrollY >= hero.offsetHeight) left = true;
        if (window.scrollY > 24) finish();
        if (left && window.scrollY <= 2) {
          left = false;
          play();
        }
      };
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
