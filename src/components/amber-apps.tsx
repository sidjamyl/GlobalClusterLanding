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
      const journey = panel.querySelector(".amber-apps-copy")!;
      const reveal = gsap.timeline({
        scrollTrigger: { trigger: journey, start: "top 77%", once: true },
      });
      reveal.from(journey.querySelectorAll(".hero-word"), {
        yPercent: 110, duration: .76, stagger: .09, ease: "power3.out",
      });
      journey.querySelectorAll("li").forEach((step, index) => {
        const arrival = .46 + index * .42;
        reveal.from(step.querySelector(".sale-dot"), {
          scale: 0, duration: .26, ease: "back.out(1.4)",
        }, arrival).from(step.querySelector(".sale-label"), {
          yPercent: 110, duration: .52, ease: "power3.out",
        }, arrival + .04);
        const line = step.querySelector(".sale-line");
        if (line) reveal.from(line, { scaleY: 0, duration: .42, ease: "sine.inOut" }, arrival);
      });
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
      <div className="sheet amber-apps-layout">
        <div className="amber-apps-copy">
          <h2 id="amber-apps-title"><span className="hero-word-mask"><span className="hero-word">Du devis</span></span>{" "}<span className="hero-word-mask"><span className="hero-word">à la facture.</span></span></h2>
          <ol className="sale-steps" role="list">
            {["Chiffrer un devis", "Enregistrer la commande", "Facturer le client"].map((label, index) => (
              <li key={label}>
                {index < 2 && <span className="sale-line" aria-hidden="true" />}
                <span className="sale-dot" aria-hidden="true" />
                <span className="sale-mask"><span className="sale-label">{label}</span></span>
              </li>
            ))}
          </ol>
        </div>
        <AppHub />
      </div>
    </section>
  );
}
