"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { AppHub } from "./app-hub";

export function AmberApps() {
  const section = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const panel = section.current;
    const hero = panel?.previousElementSibling;
    if (!panel || !hero) return;
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      // GreenSock/bGRdvMy: pin the outgoing panel while the next travels over it.
      gsap.timeline({ scrollTrigger: {
        trigger: hero, start: "bottom bottom", end: "bottom top",
        pin: true, pinSpacing: false, scrub: true, refreshPriority: 1,
      }}).to(hero.querySelector(".hero-copy"), { scale: .88, yPercent: -14, opacity: .14, ease: "none" });
      const title = panel.querySelector("h2")!;
      const split = SplitText.create(title, { type: "chars, words", charsClass: "hub-char" });
      // GreenSock/poZaJQa: rotate the letters in, then restore the semantic heading.
      const entry = gsap.timeline({ scrollTrigger: { trigger: title, start: "top 89%", once: true } });
      entry.from(split.chars, {
        duration: .86, opacity: 0, scale: 0, y: 62, rotationX: 180,
        transformOrigin: "0% 50% -50px", ease: "back.out(1.25)", stagger: .032,
        onComplete: () => split.revert(),
      }).from(panel.querySelector(".amber-apps-copy p"), { opacity: 0, y: 10, duration: .42 }, .42);
      ScrollTrigger.create({
        trigger: panel.querySelector(".dh-hub-logo"), start: "top 86%", once: true,
        onEnter: () => { panel.dataset.hubEntered = ""; },
      });
      return () => {
        split.revert();
        delete panel.dataset.hubEntered;
      };
    });
    return () => media.revert();
  }, []);

  return (
    <section className="amber-apps" ref={section} aria-labelledby="amber-apps-title">
      <div className="amber-apps-crest" aria-hidden="true" />
      <div className="sheet amber-apps-layout">
        <div className="amber-apps-copy">
          <h2 id="amber-apps-title">De la vente<br/>à la paie.</h2>
          <p>Suivez vos ventes dans GC Suite, contrôlez vos factures dans GC Connect et préparez vos bulletins dans GC Payroll.</p>
        </div>
        <AppHub />
      </div>
    </section>
  );
}
