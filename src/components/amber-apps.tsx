"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AppHub } from "./app-hub";

const targets = [
  "suite",
  "connect",
  "suite",
  "tax",
  "assets",
  "payroll",
  "atelier",
];
const features = [
  "Devis, commandes et facturation",
  "Achats et pièces fournisseurs",
  "Encaissements et trésorerie",
  "Comptabilité et états financiers",
  "Immobilisations et amortissements",
  "Paie et dossiers salariés",
  "Pièces de rechange",
];

export function AmberApps() {
  const [highlight, setHighlight] = useState("");
  const section = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const panel = section.current;
    const hero = panel?.previousElementSibling;
    if (!panel || !hero) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      // GreenSock/bGRdvMy: pin the outgoing panel while the next travels over it.
      gsap
        .timeline({
          scrollTrigger: {
            trigger: hero,
            start: "bottom bottom",
            end: "bottom top",
            pin: true,
            pinSpacing: false,
            scrub: true,
            refreshPriority: 1,
          },
        })
        .to(hero.querySelector(".hero-copy"), {
          scale: 0.88,
          yPercent: -14,
          opacity: 0.14,
          ease: "none",
        });
      const journey = panel.querySelector(".amber-apps-copy")!;
      const reveal = gsap.timeline({
        scrollTrigger: {
          trigger: journey,
          start: "top 85%",
          end: "bottom 78%",
          scrub: 0.35,
        },
      });
      reveal.from(journey.querySelectorAll(".hero-word"), {
        yPercent: 110,
        duration: 0.76,
        stagger: 0.09,
        ease: "power3.out",
      });
      journey.querySelectorAll("li").forEach((step, index) => {
        const arrival = 0.36 + index * 0.17;
        reveal
          .from(
            step.querySelector(".sale-dot"),
            {
              scale: 0,
              duration: 0.26,
              ease: "back.out(1.4)",
            },
            arrival,
          )
          .from(
            step.querySelector(".sale-label"),
            {
              yPercent: 110,
              duration: 0.52,
              ease: "power3.out",
            },
            arrival + 0.04,
          );
        const line = step.querySelector(".sale-line");
        if (line)
          reveal.from(
            line,
            { scaleY: 0, duration: 0.42, ease: "sine.inOut" },
            arrival,
          );
      });
      ScrollTrigger.create({
        trigger: panel.querySelector(".dh-hub-logo"),
        start: "top 86%",
        once: true,
        onEnter: () => {
          panel.dataset.hubEntered = "";
        },
      });
      return () => {
        delete panel.dataset.hubEntered;
      };
    });
    return () => media.revert();
  }, []);

  return (
    <section
      id="applications"
      className="amber-apps"
      ref={section}
      aria-labelledby="amber-apps-title"
    >
      <div className="sheet amber-apps-layout">
        <div className="amber-apps-copy">
          <h2 id="amber-apps-title">
            <span className="hero-word-mask">
              <span className="hero-word">Du devis</span>
            </span>{" "}
            <span className="hero-word-mask">
              <span className="hero-word">au bilan.</span>
            </span>
          </h2>
          <ol className="sale-steps" role="list">
            {features.map((label, index) => (
              <li key={label}>
                {index < features.length - 1 && (
                  <span className="sale-line" aria-hidden="true" />
                )}
                <span className="sale-dot" aria-hidden="true" />
                <a
                  className="sale-mask"
                  href={"#" + targets[index]}
                  onPointerEnter={() => setHighlight(targets[index])}
                  onPointerLeave={() => setHighlight("")}
                  onFocus={() => setHighlight(targets[index])}
                  onBlur={() => setHighlight("")}
                >
                  <span className="sale-label">{label}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
        <AppHub highlight={highlight} />
      </div>
    </section>
  );
}
