"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { SaleIllustration } from "./sale-illustration";

const steps = [
  [
    "Devis",
    "Proposez un prix.",
    "Un client vous demande dix bureaux. À 12 000 DA l’unité, votre devis s’élève à 120 000 DA.",
  ],
  [
    "Commande",
    "Confirmez la commande.",
    "Le client accepte le devis. Enregistrez les dix bureaux commandés sous la référence BC-483.",
  ],
  [
    "Facturation",
    "Établissez la facture.",
    "La facture FA-024 reprend les dix bureaux. Vous avez désormais 120 000 DA à recevoir de ce client.",
  ],
  [
    "Encaissement",
    "Suivez le solde client.",
    "Le client verse 80 000 DA par virement. Enregistrez ce règlement pour suivre les 40 000 DA restants.",
  ],
  [
    "Comptabilité",
    "Passez l’écriture.",
    "Le virement de 80 000 DA apparaît au débit du compte banque et au crédit du compte client.",
  ],
];

export function SaleStory() {
  const section = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const scroll = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);
    const media = gsap.matchMedia();
    media.add(
      "(min-width: 900px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)",
      () => {
        scroll.current = ScrollTrigger.create({
          trigger: section.current,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) =>
            setActive(Math.round(self.progress * (steps.length - 1))),
        });
        return () => {
          scroll.current = null;
        };
      },
    );
    return () => media.revert();
  }, []);
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const drawing = scene.current!;
      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { trigger: drawing, start: "top 92%", once: true },
      });
      timeline
        .from(drawing.querySelector(".paper-stack"), {
          rotation: -7,
          y: 22,
          opacity: 0,
          duration: 0.55,
          transformOrigin: "bottom left",
        })
        .from(
          drawing.querySelector(".back-paper"),
          { x: 90, opacity: 0, duration: 0.62 },
          0.05,
        )
        .from(
          drawing.querySelectorAll(".trace"),
          { drawSVG: "0%", duration: 0.64, stagger: 0.05 },
          0.14,
        )
        .from(
          drawing.querySelector(".detail-slip"),
          { x: -44, y: 18, rotation: 7, opacity: 0, duration: 0.52 },
          0.21,
        )
        .from(
          drawing.querySelectorAll(".detail-slip text"),
          { opacity: 0, y: 4, duration: 0.26, stagger: 0.045 },
          0.44,
        )
        .from(
          drawing.querySelector(".plate-caption"),
          { opacity: 0.25, y: 5, duration: 0.35 },
          0,
        );
    });
    return () => media.revert();
  }, [active]);
  function go(index: number) {
    const trigger = scroll.current;
    if (trigger)
      window.scrollTo({
        top:
          trigger.start +
          ((trigger.end - trigger.start) * index) / (steps.length - 1),
        behavior: "instant",
      });
    setActive(index);
  }
  return (
    <section
      id="suite"
      className="sale-story"
      ref={section}
      aria-labelledby="sale-title"
    >
      <div className="sale-sticky">
        <div className="folio-shell">
          <h2 id="sale-title">
            GC Suite <span>Du devis à l’écriture comptable.</span>
          </h2>
          <div
            className="sale-ruler"
            aria-label="Étapes de la vente"
            role="group"
          >
            {steps.map(([name], i) => (
              <button
                type="button"
                key={name}
                onClick={() => go(i)}
                aria-pressed={i === active}
                aria-label={name}
              >
                <b>{i + 1}</b>
                <span>{name}</span>
              </button>
            ))}
          </div>
          <div className="sale-frame" ref={scene}>
            <div className="sale-frame-copy">
              <div className="plate-caption" aria-live="polite">
                <h3>{steps[active][1]}</h3>
                <p>{steps[active][2]}</p>
              </div>
              <div className="plate-nav">
                <button
                  onClick={() => go(active - 1)}
                  disabled={active === 0}
                  aria-label="Étape précédente"
                >
                  <ArrowLeft />
                </button>
                <button
                  onClick={() => go(active + 1)}
                  disabled={active === steps.length - 1}
                  aria-label="Étape suivante"
                >
                  <ArrowRight />
                </button>
              </div>
            </div>
            <div className="plate-mount" key={active}>
              <SaleIllustration step={active} />
            </div>
          </div>
        </div>
      </div>
      <div className="step-snaps" aria-hidden="true">
        {steps.map(([name]) => (
          <i key={name} />
        ))}
      </div>
    </section>
  );
}
