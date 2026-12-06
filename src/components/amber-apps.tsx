"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { AppHub } from "./app-hub";
import { DitherWaveArt } from "./dither-wave-art";

export function AmberApps() {
  const section = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const panel = section.current;
    if (!panel) return;
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const media = gsap.matchMedia();
    media.add({
      desktop: "(min-width: 850px) and (min-height: 640px)",
      mobile: "(max-width: 849px), (max-height: 639px)",
      motion: "(prefers-reduced-motion: no-preference)",
    }, ({ conditions }) => {
      if (!conditions?.motion) return;
      const title = panel.querySelector<HTMLElement>("h2")!;
      const hub = panel.querySelector(".dh-hub");
      const paragraph = panel.querySelector(".amber-apps-copy p");
      const split = SplitText.create(title, { type: "chars, words" });
      // GSAP Pinned Panels uses pin with a scrubbed timeline and spacing for exit.
      const desktop = conditions.desktop;
      const reveal = gsap.timeline({
        scrollTrigger: desktop
          ? { trigger: panel, start: "top top", end: "+=70%", pin: true, pinSpacing: true, scrub: .35 }
          : { trigger: panel, start: "top 78%", once: true },
      });
      reveal.from(hub, { y: 42, opacity: .15, duration: .5, ease: "power2.out" }, 0)
        .from(paragraph, { y: 12, opacity: 0, duration: .3 }, .55);
      // GSAP Revert after animation restores the original text after the character entrance.
      const text = gsap.from(split.chars, {
        opacity: 0, scale: .8, y: 14, rotationX: 35, stagger: .026,
        duration: .38, ease: "back.out(1.15)", paused: true,
        onComplete: () => { split.revert(); },
      });
      const entrance = ScrollTrigger.create({
        trigger: panel,
        start: "top 65%",
        once: true,
        onEnter: () => {
          panel.dataset.hubEntered = "true";
          text.play();
        },
      });
      return () => {
        entrance.kill();
        split.revert();
        delete panel.dataset.hubEntered;
      };
    }, panel);
    return () => media.revert();
  }, []);

  return (
    <section className="amber-apps" ref={section} aria-labelledby="amber-apps-title">
      <DitherWaveArt />
      <div className="sheet amber-apps-layout">
        <div className="amber-apps-copy">
          <h2 id="amber-apps-title">Vos outils de gestion, au même endroit.</h2>
          <p>Accédez à vos applications de gestion, de comptabilité et de paie depuis Global Cluster.</p>
        </div>
        <AppHub name="Global Cluster" logo="/wp-content/uploads/2022/12/logo_globalcluster.png" />
      </div>
    </section>
  );
}
