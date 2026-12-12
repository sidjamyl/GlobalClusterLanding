"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Check,
  FileText,
  RotateCcw,
  ScanLine,
  X,
  BookOpen,
  Maximize2,
} from "lucide-react";
import {
  AssetRegister,
  Bearing,
  Comparison,
  Payroll,
} from "./atelier-instruments";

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
          <ArrowUpRight size={16} />
        </Link>
      )}
    </div>
  );
}

const screens = [
  {
    tab: "Comptabiliser",
    file: "suite-journal",
    width: 1433,
    height: 258,
    alt: "Choix du journal et commande Comptabiliser dans GC Suite.",
  },
  {
    tab: "Rechercher",
    file: "suite-ecritures",
    width: 1182,
    height: 470,
    alt: "Recherche d’écritures par journal, période, compte et numéro de pièce.",
  },
];

function Automation() {
  const [screen, setScreen] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const selected = screens[screen];
  useLayoutEffect(() => {
    // Switching the image changes the positions of all following triggers.
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [screen]);
  return (
    <section className="automation">
      <div className="folio-shell">
        <div className="product-copy">
          <h2>Automatisez vos écritures.</h2>
          <p>
            Choisissez le journal sur la pièce et lancez la comptabilisation.
            Retrouvez ensuite l’écriture par compte, par période ou par numéro
            de pièce.
          </p>
        </div>
        <div className="automation-flow" aria-hidden="true">
          <span>
            <FileText />
            Pièce
          </span>
          <i />
          <span>
            <BookOpen />
            Journal
          </span>
          <i />
          <span>
            <Check />
            Écriture
          </span>
        </div>
        <div className="suite-screen">
          <div className="suite-toolbar">
            <strong>GC Suite</strong>
            <div
              className="switcher"
              role="group"
              aria-label="Vues de GC Suite"
            >
              {screens.map((s, i) => (
                <button
                  key={s.tab}
                  aria-pressed={screen === i}
                  onClick={() => setScreen(i)}
                >
                  {s.tab}
                </button>
              ))}
            </div>
            <button
              className="zoom-screen"
              onClick={() => modal.current?.showModal()}
              aria-label="Agrandir la capture"
            >
              <Maximize2 size={16} />
            </button>
          </div>
          <div className="suite-image">
            <Image
              key={selected.file}
              src={`/assets/${selected.file}.webp`}
              width={selected.width}
              height={selected.height}
              alt={selected.alt}
            />
          </div>
          {screen === 0 && (
            <div className="journal-demo">
              <header>
                Exemple d’encaissement <span>VR-061</span>
              </header>
              <table>
                <thead>
                  <tr>
                    <th>Compte</th>
                    <th>Débit</th>
                    <th>Crédit</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Banque</td>
                    <td>80 000 DA</td>
                    <td>—</td>
                  </tr>
                  <tr>
                    <td>Client</td>
                    <td>—</td>
                    <td>80 000 DA</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
        <dialog
          className="screen-modal"
          ref={modal}
          aria-label="Capture de GC Suite"
        >
          <button
            className="button secondary"
            onClick={() => modal.current?.close()}
          >
            <X size={16} />
            Fermer
          </button>
          <div>
            <Image
              src={`/assets/${selected.file}.webp`}
              width={selected.width}
              height={selected.height}
              alt={selected.alt}
            />
          </div>
        </dialog>
      </div>
    </section>
  );
}

const phases = ["Réception", "Extraction", "Contrôle", "Approbation"];
function Capture() {
  const [stage, setStage] = useState(0);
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
        .call(() => setStage(1), [], 0.78)
        .fromTo(
          el.querySelector(".scan"),
          { top: "0%", opacity: 1 },
          { top: "100%", opacity: 1, duration: 1.55, ease: "sine.inOut" },
          0.78,
        )
        .set(el.querySelector(".scan"), { opacity: 0 })
        .from(
          el.querySelectorAll(".extraction dl div"),
          { opacity: 0, x: -16, stagger: 0.3, duration: 0.45 },
          1.16,
        )
        .call(() => setStage(2), [], 2.45)
        .call(() => setStage(3), [], 4);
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
  function jump(i: number) {
    timeline.current?.pause([0.66, 1.94, 2.7, 4][i]);
    setStage(i);
  }
  return (
    <div ref={panel} className="capture instrument" data-stage={stage}>
      <div className="documents">
        <div className="receipt">
          <div className="scan" />
          <h3>Facture</h3>
          <span>Fournitures Atlas</span>
          <small>FA-024</small>
          <div className="receipt-lines" />
          <div>10 bureaux</div>
          <strong>120 000 DA</strong>
          <div className="barcode" />
        </div>
        <div className="extraction">
          <header>
            {stage === 3 ? <Check /> : <ScanLine />}
            {
              ["Pièce reçue", "Extraction", "À contrôler", "Pièce approuvée"][
                stage
              ]
            }
          </header>
          <dl>
            <div>
              <dt>Fournisseur</dt>
              <dd>Fournitures Atlas</dd>
            </div>
            <div>
              <dt>Référence</dt>
              <dd>FA-024</dd>
            </div>
            <div>
              <dt>Montant</dt>
              <dd>120 000 DA</dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="capture-controls">
        <div role="group" aria-label="Traitement de la facture">
          {phases.map((name, i) => (
            <button
              key={name}
              onClick={() => jump(i)}
              aria-pressed={stage === i}
            >
              {name}
            </button>
          ))}
        </div>
        <button
          aria-label="Rejouer le traitement"
          onClick={() => {
            setStage(0);
            timeline.current?.restart();
          }}
        >
          <RotateCcw size={16} />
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
        rotationX: 22,
        y: 90,
        scale: 0.88,
        transformOrigin: "50% 0%",
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          end: "center 55%",
          scrub: 0.3,
        },
      });
      gsap.from(el.querySelectorAll(".bearing-ring"), {
        xPercent: (i: number) => (i - 1) * 52,
        yPercent: (i: number) => (1 - i) * 12,
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: el.querySelector(".bearing"),
          start: "top 92%",
          end: "center 55%",
          scrub: 0.25,
        },
      });
    });
    return () => media.revert();
  }, []);
  return (
    <div className="exhibits" ref={root}>
      <Automation />
      <section className="exhibit folio-shell" id="connect">
        <ProductCopy
          name="GC Connect"
          title="Vos factures fournisseurs."
          copy="GC Connect extrait les données comptables et les lignes d’écriture de vos factures PDF. Vérifiez les montants avant d’approuver chaque pièce."
        />
        <Capture />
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
      <section className="exhibit folio-shell" id="tax">
        <ProductCopy
          name="GC Tax Reporting"
          title="De la balance au bilan."
          copy="Importez votre balance Excel ou TXT, contrôlez les comptes et préparez vos états financiers et votre liasse fiscale."
          href="/solutions/etats-financiers"
          action="Découvrir les états financiers"
        />
        <Comparison />
      </section>
      <section className="exhibit reverse folio-shell" id="payroll">
        <ProductCopy
          name="GC Payroll"
          title="La paie de vos équipes."
          copy="Saisissez les variables du mois et simulez la paie avant validation. Ajoutez une prime pour voir son effet sur le salaire brut."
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
            copy="Gérez les pièces de votre atelier par référence. Décomposez le roulement PR-6205 pour voir ses deux bagues et sa rangée de billes."
            href="/solutions/gestion-pr"
            action="Découvrir Gestion PR"
          />
          <Bearing />
        </div>
      </section>
    </div>
  );
}
