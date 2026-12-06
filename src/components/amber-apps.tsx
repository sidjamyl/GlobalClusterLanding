"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AppHub } from "./app-hub";

export function AmberApps() {
  const section = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const panel = section.current;
    const hero = panel?.previousElementSibling;
    if (!panel || !hero) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      // GreenSock/bGRdvMy: pin the outgoing panel while the next travels over it.
      gsap.timeline({ scrollTrigger: {
        trigger: hero, start: "bottom bottom", end: "bottom top",
        pin: true, pinSpacing: false, scrub: true, refreshPriority: 1,
      }}).to(hero.querySelector(".hero-copy"), { scale: .88, yPercent: -14, opacity: .14, ease: "none" });
      const card = panel.querySelector(".amber-apps-copy")!;
      gsap.timeline({ scrollTrigger: { trigger: card, start: "top 83%", once: true } })
        .from(card.querySelector(".card-tide"), { yPercent: -75, rotation: -4, duration: 1.35, ease: "power3.out" })
        .from(card.querySelectorAll(".hero-word"), { yPercent: 110, duration: .74, stagger: .11, ease: "power3.out" }, .32)
        .from(card.querySelector("p"), { opacity: 0, y: 7, duration: .46 }, .66);
      ScrollTrigger.create({
        trigger: panel.querySelector(".dh-hub-logo"), start: "top 86%", once: true,
        onEnter: () => { panel.dataset.hubEntered = ""; },
      });
      return () => {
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
          <div className="card-tide" aria-hidden="true" />
          <h2 id="amber-apps-title"><span className="hero-word-mask"><span className="hero-word">De la vente</span></span>{" "}<span className="hero-word-mask"><span className="hero-word">à la paie.</span></span></h2>
          <p>Suivez vos ventes, contrôlez vos factures et préparez les bulletins de vos équipes.</p>
        </div>
        <AppHub />
      </div>
    </section>
  );
}
