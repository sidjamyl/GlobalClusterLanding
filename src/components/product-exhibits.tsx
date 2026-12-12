"use client";

import Image from "next/image";
import { TaxReporting } from "./tax-reporting";
import { SceneField } from "./scene-motion";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RotateCcw, X, Maximize2 } from "lucide-react";
import { AssetRegister, Bearing, Payroll } from "./atelier-instruments";

function ProductCopy({
  name,
  title,
  copy,
  href,
  action,
}: {
  name: string;
  title: string;
  copy: string;
  href?: string;
  action?: string;
}) {
  return (
    <div className="product-copy">
      <h2>
        {name} <span>{title}</span>
      </h2>
      <p>{copy}</p>
      {href && (
        <Link className="folio-link" href={href}>
          {action}
        </Link>
      )}
    </div>
  );
}

function Automation() {
  const modal = useRef<HTMLDialogElement>(null);
  const screen = (
    <Image
      src="/assets/studio/suite-automation.png"
      width={1986}
      height={1044}
      alt="GC Suite, traitements automatisés. Saisie guidée, gestion des abonnements, réaffectation des comptes et lettrage automatique."
    />
  );
  return (
    <section className="automation">
      <SceneField edge="screen" />
      <div className="folio-shell">
        <h2>Automatisez vos écritures récurrentes.</h2>
        <p>
          Préparez un modèle, vérifiez les échéances, puis générez les
          écritures.
        </p>
        <button
          type="button"
          className="suite-screen"
          aria-label="Agrandir les traitements automatisés de GC Suite"
          onClick={() => modal.current?.showModal()}
        >
          {screen}
          <Maximize2 className="zoom-screen" size={18} />
        </button>
        <dialog
          className="screen-modal"
          aria-label="Traitements automatisés"
          ref={modal}
        >
          <button
            type="button"
            aria-label="Fermer"
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
          <div>{screen}</div>
        </dialog>
      </div>
    </section>
  );
}
function Capture() {
  const panel = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion:no-preference)", () => {
      const el = panel.current!;
      const tl = gsap.timeline({ paused: true });
      timeline.current = tl;
      tl.from(el.querySelector(".receipt"), {
        y: 44,
        rotate: -9,
        duration: 0.65,
        ease: "power3.out",
      })
        .fromTo(
          el.querySelector(".scan"),
          { top: "0%", opacity: 1 },
          { top: "100%", opacity: 1, duration: 1.55, ease: "sine.inOut" },
          0.78,
        )
        .set(el.querySelector(".scan"), { opacity: 0 })
        .from(
          el.querySelector(".receipt strong span"),
          {
            backgroundColor: "transparent",
            duration: 0.28,
          },
          1.8,
        )
        .from(
          el.querySelector(".extraction"),
          {
            autoAlpha: 0,
            xPercent: -24,
            y: -16,
            rotation: -5,
            scale: 0.82,
            duration: 0.72,
            ease: "power3.out",
          },
          1.94,
        );
      ScrollTrigger.create({
        trigger: el,
        start: "top 72%",
        once: true,
        onEnter: () => {
          if (!tl.progress()) tl.play();
        },
      });
      return () => {
        timeline.current = null;
      };
    });
    return () => media.revert();
  }, []);
  return (
    <div ref={panel} className="capture instrument">
      <div className="documents">
        <div className="receipt">
          <div className="scan" />
          <h3>Imprimerie du Port</h3>
          <span>Alger</span>
          <b>Facture FA-135</b>
          <div>50 cartons de papier A4</div>
          <div>
            Montant HT <span>50 000 DA</span>
          </div>
          <div>
            TVA <span>9 500 DA</span>
          </div>
          <strong>
            Net à payer <span>59 500 DA</span>
          </strong>
          <small>Règlement par virement</small>
        </div>
        <div className="extraction">
          <span>Montant à vérifier</span>
          <strong>59 500 DA</strong>
          <button
            type="button"
            aria-label="Rejouer l’extraction du montant"
            onClick={() => timeline.current?.restart()}
          >
            <RotateCcw aria-hidden="true" size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

export function ProductExhibits() {
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const el = root.current!;
      const section = el.querySelector(".automation")!;
      gsap.from(section.querySelector(".suite-screen"), {
        rotationX: 42,
        yPercent: -42,
        scale: 0.55,
        opacity: 0,
        transformOrigin: "50% 90%",
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          end: "center 52%",
          scrub: 0.55,
        },
      });
      gsap.from(el.querySelectorAll(".bearing-ring"), {
        xPercent: (i: number) => (i - 1) * 52,
        yPercent: (i: number) => (1 - i) * 12,
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: el.querySelector(".bearing"),
          start: "top 92%",
          end: "center 52%",
          scrub: 0.25,
        },
      });
    });
    return () => media.revert();
  }, []);
  return (
    <div className="exhibits" ref={root}>
      <Automation />
      <section className="scene-connect" id="connect">
        <SceneField edge="connect" />
        <div className="exhibit folio-shell">
          <ProductCopy
            name="GC Connect"
            title="Vérifiez la facture à la source."
            copy="GC Connect extrait les lignes d’écriture de vos factures PDF. Comparez les montants à la facture d’origine avant d’approuver la pièce."
          />
          <Capture />
        </div>
      </section>
      <section className="asset-section" id="assets">
        <div className="folio-shell">
          <ProductCopy
            name="GC Assets"
            title="Vos immobilisations."
            copy="Retrouvez un bien par famille ou par emplacement. Ouvrez sa fiche pour consulter son plan d’amortissement."
          />
          <AssetRegister />
        </div>
      </section>
      <TaxReporting />
      <section className="exhibit reverse folio-shell" id="payroll">
        <ProductCopy
          name="GC Payroll"
          title="La paie de vos équipes."
          copy="Retrouvez les dossiers de vos salariés et l’historique de leurs bulletins pour chaque société."
          href="/solutions/paie-rh"
          action="Découvrir la paie"
        />
        <Payroll />
      </section>
      <section id="atelier">
        <div className="exhibit folio-shell">
          <ProductCopy
            name="Gestion PR"
            title="Les pièces de rechange."
            copy="Retrouvez les pièces de votre atelier par référence, du roulement à billes à la bague de rechange."
            href="/solutions/gestion-pr"
            action="Découvrir Gestion PR"
          />
          <Bearing />
        </div>
      </section>
    </div>
  );
}
