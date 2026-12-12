"use client";

import Image from "next/image";
import { TaxReporting } from "./tax-reporting";
import { SceneField } from "./scene-motion";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RotateCcw, X, Maximize2 } from "lucide-react";
import { AssetRegister } from "./asset-register";
import { Payroll } from "./payroll";
import { PageGrain } from "./page-grain";
import { Bearing } from "./atelier-instruments";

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
          { yPercent: 0, opacity: 1 },
          { yPercent: 100, opacity: 1, duration: 1.55, ease: "sine.inOut" },
          0.78,
        )
        .set(el.querySelector(".scan"), { opacity: 0 })
        .from(
          el.querySelector(".invoice-match"),
          {
            scaleX: 0,
            transformOrigin: "left",
            duration: 0.28,
          },
          1.87,
        )
        .from(
          el.querySelector(".extraction"),
          {
            autoAlpha: 0,
            y: -18,
            duration: 0.72,
            ease: "power3.out",
          },
          2.12,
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
    <div ref={panel} className="capture">
      <div className="receipt">
        <Image
          src="/assets/studio/FA2026-008.png"
          width={1272}
          height={1800}
          alt="Facture FA2026-008 du 5 février 2026, émise par IB Software. Total à payer de 121 867,90 DA."
        />
        <div className="scan" />
        <div className="invoice-match" />
      </div>
      <div className="extraction">
        <span>Total à payer</span>
        <strong>121 867,90 DA</strong>
        <button
          type="button"
          aria-label="Rejouer l’extraction du montant"
          onClick={() => timeline.current?.restart()}
        >
          <RotateCcw aria-hidden="true" size={15} />
        </button>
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
        <div className="exhibit folio-shell">
          <ProductCopy
            name="GC Connect"
            title="Vérifiez la facture à la source."
            copy="GC Connect extrait les lignes d’écriture de vos factures PDF. Comparez les montants à la facture d’origine avant d’approuver la pièce."
          />
          <Capture />
        </div>
      </section>
      <PageGrain side="left" />
      <TaxReporting />
      <AssetRegister />
      <PageGrain />
      <section className="exhibit reverse folio-shell" id="payroll">
        <ProductCopy
          name="GC Payroll"
          title="Du pointage au bulletin."
          copy="Comparez les heures pointées au bulletin de chaque salarié avant de valider la paie."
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
      <PageGrain side="left" />
    </div>
  );
}
