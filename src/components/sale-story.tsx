"use client";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { sales, SaleIllustration } from "./sale-illustration";
import { useScene, type SceneAnimation } from "./scene-motion";

export function SaleStory() {
  const ref = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const scroll = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const previous = useRef(0);
  const last = sales.length - 1;
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);
    const mm = gsap.matchMedia();
    mm.add(
      "(min-height: 640px) and (prefers-reduced-motion: no-preference)",
      () => {
        const trigger = ScrollTrigger.create({
          trigger: ref.current,
          start: "top top",
          end: "bottom bottom",
          onUpdate: ({ progress }) => setActive(Math.round(progress * last)),
          onRefresh: ({ progress }) => setActive(Math.round(progress * last)),
        });
        scroll.current = trigger;
        return () => {
          scroll.current = null;
        };
      },
    );
    return () => mm.revert();
  }, [last]);
  const enter = useCallback<SceneAnimation>(
    (tl, node) => {
      const n = active,
        reverse = n < previous.current;
      previous.current = n;
      tl.from(
        ".sale-name,.sale-description",
        { y: reverse ? -15 : 15, opacity: 0, stagger: 0.075, duration: 0.52 },
        0,
      )
        .from(
          ".source",
          {
            rotation: reverse ? -12 : n % 2 ? -13 : 12,
            y: reverse ? -58 : n ? 42 : 135,
            scale: n ? 0.86 : 0.64,
            duration: 0.83,
            ease: "power4.out",
            opacity: 0,
          },
          0,
        )
        .from(
          ".copy",
          {
            rotation: (i: number) => (i ? 8 : -10),
            x: (i: number) => (i ? 42 : -34),
            stagger: 0.1,
            duration: 0.85,
            ease: "power3.out",
          },
          0.07,
        )
        .from(
          ".left",
          {
            x: 155,
            y: 40,
            rotation: 22,
            scale: 0.55,
            opacity: 0,
            duration: 0.9,
            ease: "back.out(1.05)",
          },
          0.13,
        )
        .from(
          ".right",
          {
            x: -123,
            y: 22,
            rotation: -14,
            scale: 0.48,
            opacity: 0,
            duration: 0.87,
            ease: "back.out(1.28)",
          },
          0.37,
        )
        .from(".money", { y: 14, opacity: 0, duration: 0.36 }, 0.46);
      tl.from(
        ".draw",
        { drawSVG: "0%", duration: 0.66, stagger: 0.15, ease: "power2.inOut" },
        0.2,
      );
      if (n === 0)
        tl.from(
          ".left path:not(.orange)",
          {
            duration: 0.75,
            scaleY: 0,
            transformOrigin: "50% 30%",
            stagger: 0.05,
            ease: "power3.out",
          },
          0.4,
        );
      if (n === 1)
        tl.from(
          ".left path.orange",
          { duration: 0.75, scaleX: 0, transformOrigin: "left top" },
          0.66,
        );
      if (n === 2)
        tl.from(
          ".right path",
          { duration: 0.45, opacity: 0, stagger: 0.016 },
          0.75,
        );
      if (n === 3) {
        const remaining = { value: 120000 },
          balance = node.querySelector(".right text:last-of-type")!;
        tl.to(
          remaining,
          {
            value: 40000,
            duration: 1.04,
            ease: "power3.inOut",
            onUpdate() {
              balance.textContent =
                (Math.round(remaining.value / 100) * 100).toLocaleString(
                  "fr-FR",
                ) + " DA";
            },
          },
          0.72,
        );
      }
      if (n === 4) {
        tl.to(
          ".left",
          {
            x: 135,
            y: -35,
            rotation: 10,
            opacity: 0,
            scale: 0.7,
            duration: 0.65,
            ease: "power3.inOut",
          },
          1.13,
        )
          .to(
            ".right",
            {
              x: -155,
              opacity: 0,
              scale: 0.57,
              duration: 0.65,
              ease: "power3.inOut",
            },
            1.13,
          )
          .to(
            ".source",
            {
              rotation: 6,
              scale: 0.72,
              y: -33,
              duration: 0.65,
              ease: "power3.inOut",
            },
            1.16,
          )
          .from(
            ".ledgerbook",
            {
              opacity: 0,
              y: 104,
              scale: 0.58,
              rotation: -9,
              duration: 0.92,
              ease: "power4.out",
            },
            1.47,
          )
          .from(
            ".half",
            {
              scaleX: 0,
              transformOrigin: "center center",
              duration: 0.74,
              stagger: 0.12,
              ease: "power3.inOut",
            },
            1.55,
          )
          .from(
            ".legnum",
            {
              x: (i: number) => (i ? -97 : 108),
              y: -72,
              opacity: 0,
              duration: 0.86,
              stagger: 0.1,
              ease: "power3.inOut",
            },
            2.06,
          )
          .from(
            ".settle",
            {
              strokeDasharray: 280,
              strokeDashoffset: 280,
              duration: 0.7,
              stagger: 0.05,
            },
            2.68,
          );
      }

      tl.timeScale(n === last ? 1.52 : 1.22);
    },
    [active, last],
  );
  useScene(scene, enter);
  function go(index: number) {
    const trigger = scroll.current;
    if (trigger)
      window.scrollTo({
        top: trigger.start + ((trigger.end - trigger.start) * index) / last,
        behavior: "instant",
      });
    setActive(index);
  }
  return (
    <section
      className="sale-story"
      ref={ref}
      id="suite"
      aria-label="GC Suite, du devis à l’écriture comptable"
    >
      <div className="story sale-sticky">
        <div className="scene-body" ref={scene}>
          <div className="txt">
            <div aria-live="polite" aria-atomic="true">
              <h2>
                GC Suite <span className="sale-name">{sales[active][0]}</span>
              </h2>
              <p className="sale-description">{sales[active][1]}</p>
            </div>
            <div
              className="sale-timeline"
              role="group"
              aria-label="Étapes de la vente"
            >
              {["Devis", "Commande", "Facture", "Règlement", "Écriture"].map(
                (label, i) => (
                  <button
                    type="button"
                    key={label}
                    aria-current={i === active ? "step" : undefined}
                    data-past={i < active}
                    onClick={() => go(i)}
                  >
                    <span aria-hidden="true" />
                    {label}
                  </button>
                ),
              )}
            </div>
          </div>
          <button
            type="button"
            className="art sale-art"
            aria-label={
              active === last
                ? "Revoir le devis"
                : "Étape suivante, " + sales[active + 1][0]
            }
            onClick={() => go((active + 1) % sales.length)}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                e.preventDefault();
                go(
                  (active + (e.key === "ArrowLeft" ? last : 1)) % sales.length,
                );
              }
            }}
          >
            <SaleIllustration step={active} key={active} />
          </button>
        </div>
      </div>
      <div className="step-snaps" aria-hidden="true">
        {sales.map(([name]) => (
          <i key={name} />
        ))}
      </div>
    </section>
  );
}
