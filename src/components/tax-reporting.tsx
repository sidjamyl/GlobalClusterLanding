"use client";
import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { SceneField, useScene, type SceneAnimation } from "./scene-motion";
import { ClusterSymbol } from "./cluster-symbol";

const pending = ["Bilan actif", "Bilan passif", "Compte de résultat"];

export function TaxReporting() {
  const [financial, setFinancial] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const total = financial ? 7 : 19;
  const turnPages = useCallback<SceneAnimation>(
    (tl, node) => {
      const book = node.querySelector(".cover")!;
      const pages = Array.from(
        node.querySelectorAll<HTMLElement>(".leaf:not(.cover)"),
      );
      gsap.set(pages, {
        xPercent: (i: number) => (i - total) * 0.61,
        yPercent: (i: number) => (total - i) * 0.69,
        z: (i: number) => i * 0.52,
      });
      gsap.set(book, { z: 12 });
      tl.from(
        ".folio",
        {
          yPercent: 16,
          opacity: 0,
          duration: 0.72,
          rotationZ: -16,
          rotationY: -53,
          ease: "power3.out",
        },
        0,
      ).from(
        ".tax-name,.tax-copy,.counter",
        { y: 15, opacity: 0, duration: 0.54, stagger: 0.07 },
        0,
      );
      if (financial) {
        tl.to(
          pages,
          {
            rotationZ: (i: number) => -17 + i * 2,
            xPercent: (i: number) => -15 + i * 2.15,
            stagger: 0.09,
            duration: 0.7,
          },
          0.38,
        ).to(
          pages,
          {
            rotationZ: 0,
            xPercent: (i: number) => (i - 7) * 0.61,
            duration: 0.8,
          },
          1.7,
        );
        return;
      }
      tl.to(
        book,
        { rotationY: -104, opacity: 0, duration: 0.92, ease: "power3.inOut" },
        0.44,
      );
      const top = pages.slice(-pending.length);
      const amount = node.querySelector(".counter strong")!;
      gsap.set(
        top.map((el) => el.querySelector(".seal")),
        { opacity: 0 },
      );
      tl.to(
        top,
        {
          xPercent: (i: number) => [12, 3, -6][i],
          yPercent: (i: number) => [-28, -7, 14][i],
          rotationZ: (i: number) => [3, 0, -3][i],
          duration: 0.83,
          stagger: 0.09,
          ease: "power2.inOut",
        },
        0.83,
      );
      top.reverse().forEach((el, i) => {
        const start = 1.96 + i * 1.35;
        tl.fromTo(
          el.querySelector(".seal"),
          { opacity: 0, scale: 2.4, rotation: -20 },
          {
            opacity: 1,
            scale: 1,
            rotation: -10,
            duration: 0.26,
            ease: "power4.in",
          },
          start,
        )
          .to(
            el,
            { scale: 0.98, duration: 0.08, yoyo: true, repeat: 1 },
            start + 0.26,
          )
          .set(amount, { textContent: 17 + i }, start + 0.26)
          .fromTo(".counter", { y: 4 }, { y: 0, duration: 0.3 }, start + 0.26)
          .to(
            el,
            {
              xPercent: 66,
              rotationZ: 22,
              yPercent: -22,
              duration: 0.48,
              ease: "power2.in",
            },
            start + 0.55,
          )
          .set(el, { z: -5 - i }, start + 1.03)
          .to(
            el,
            {
              xPercent: -12,
              yPercent: 14,
              rotationZ: 0,
              duration: 0.56,
              ease: "power3.out",
            },
            start + 1.03,
          );
      });
      tl.to(
        book,
        { opacity: 1, rotationY: 0, duration: 0.75, ease: "power3.inOut" },
        6.2,
      )
        .to(".folio", { rotationY: 85, opacity: 0, duration: 0.54 }, 7.36)
        .call(() => setFinancial(true), [], 7.91);
    },
    [financial, total],
  );
  useScene(ref, turnPages);
  return (
    <section
      className="story scene-tax"
      id="tax"
      ref={ref}
      aria-labelledby="tax-title"
    >
      <SceneField edge="tax" />
      <div className="scene-body" key={total}>
        <div className="txt">
          <h2 id="tax-title">
            GC Tax Reporting{" "}
            <span className="tax-name">
              {financial ? "Les états financiers." : "La liasse fiscale."}
            </span>
          </h2>
          <p className="tax-copy">
            {financial
              ? "Les sept tableaux ont été approuvés. Retrouvez le détail de chaque validation pour cet exercice."
              : "Repérez les tableaux en attente et retrouvez, pour chacun, qui l’a enregistré et qui l’a approuvé."}
          </p>
          <div className="counter">
            <strong>{financial ? 7 : 16}</strong> <em>sur {total}</em>
            <span className="state">tableaux approuvés</span>
          </div>
          <Link className="folio-link" href="/solutions/etats-financiers">
            Découvrir les états financiers
          </Link>
        </div>
        <button
          type="button"
          className="art taxart"
          onClick={() => setFinancial(!financial)}
          aria-label={
            financial
              ? "Revoir la validation de la liasse fiscale"
              : "Voir les états financiers"
          }
        >
          <span className="folio" aria-hidden="true">
            {Array.from({ length: total }, (_, i) => {
              const title = financial ? null : pending[total - i - 1];
              return (
                <span className="leaf" key={i}>
                  {!financial && i === total - pending.length - 1 && (
                    <span className="rows" />
                  )}
                  {title && (
                    <>
                      <strong>{title}</strong>
                      <span className="rows" />
                      <span className="seal">Approuvé</span>
                      <span className="mini" />
                    </>
                  )}
                </span>
              );
            })}
            <span className="leaf cover">
              <ClusterSymbol />
              <strong>
                {financial ? (
                  <>
                    États
                    <br />
                    financiers
                  </>
                ) : (
                  <>
                    Liasse
                    <br />
                    fiscale
                  </>
                )}
              </strong>
            </span>
          </span>
        </button>
      </div>
    </section>
  );
}
