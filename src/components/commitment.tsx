"use client";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  ZoomIn,
  ZoomOut,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { useScene, type SceneAnimation } from "./scene-motion";
import { Algiers } from "./algiers";

const rollYear: SceneAnimation = (tl) => {
  tl.fromTo(
    ".year i",
    { yPercent: 0 },
    { yPercent: -300, duration: 1.55, stagger: 0.12, ease: "power3.inOut" },
    0,
  )
    .from(
      ".proof-sheet",
      {
        y: 78,
        rotation: 0,
        scale: 0.9,
        autoAlpha: 0,
        duration: 1.04,
        ease: "power3.out",
        stagger: 0.13,
      },
      0.1,
    )
    .from(
      ".proof-back",
      { xPercent: -16, rotation: -5, duration: 0.85, ease: "power3.inOut" },
      1.23,
    )
    .from(
      ".proof-front",
      {
        rotationY: -24,
        transformOrigin: "0% 60%",
        duration: 0.85,
        ease: "power3.out",
      },
      1.23,
    );
};
const revealCity: SceneAnimation = (tl) => {
  tl.from(".sky", { duration: 1.9, y: 70, opacity: 0 }, 0)
    .from(".town", { duration: 1.42, y: 36, opacity: 0, ease: "power2.out" }, 0)
    .from(
      ".hillside",
      { duration: 1.1, y: 18, stagger: 0.065, ease: "power3.out" },
      0,
    )
    .from(".ships", { duration: 5, x: -48, ease: "sine.out" }, 0);
};
export function Commitment() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(false);
  function openDocument() {
    setZoom(false);
    dialog.current?.querySelector(".reading-page")?.scrollTo(0, 0);
    setPage(1);
    dialog.current?.showModal();
  }
  const law = useRef<HTMLElement>(null),
    people = useRef<HTMLElement>(null);
  useScene(law, rollYear);
  useScene(people, revealCity);
  return (
    <>
      <section
        className="story scene-law"
        id="engagement"
        aria-labelledby="commitment"
        ref={law}
      >
        <div className="scene-body">
          <div className="proof-copy">
            <div className="year" aria-hidden="true">
              {Array.from("2027", (v, i) => (
                <i key={i}>
                  {[0, 2, 1, 0].map((k, row) => (
                    <b key={row}>{(Number(v) - k + 10) % 10}</b>
                  ))}
                </i>
              ))}
            </div>
            <h2 id="commitment">
              Notre engagement d’éditeur <span>est déjà disponible.</span>
            </h2>
            <p>
              Pour Global Cluster version 27 et suivantes, notre attestation
              précise comment vos écritures sont protégées, conservées et
              archivées. Elle identifie les modules et les dossiers concernés.
            </p>
            <button type="button" className="proof-read" onClick={openDocument}>
              Consulter le modèle <Maximize2 size={16} />
            </button>
            <a
              className="proof-law"
              href="https://www.joradp.dz/FTP/jo-francais/2025/F2025088.pdf#page=50"
              target="_blank"
              rel="noopener"
            >
              Loi de finances 2026, articles 74 et 109{" "}
              <ArrowUpRight size={15} />
            </a>
          </div>
          <button
            className="proof-pages"
            type="button"
            aria-label="Feuilleter les deux pages de l’attestation"
            onClick={openDocument}
          >
            <Image
              className="proof-sheet proof-back"
              src="/assets/studio/engagement-2.png"
              alt=""
              width={1224}
              height={1584}
            />
            <Image
              className="proof-sheet proof-front"
              src="/assets/studio/engagement-1.png"
              alt=""
              width={1224}
              height={1584}
            />
          </button>
        </div>
        <dialog
          ref={dialog}
          className="proof-reader"
          aria-label="Modèle d’attestation de l’éditeur"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPage(1);
            if (e.key === "ArrowRight") setPage(2);
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) dialog.current?.close();
          }}
        >
          <div className="reader-bar">
            <button
              type="button"
              aria-label="Page précédente"
              aria-disabled={page === 1}
              onClick={() => setPage(1)}
            >
              <ArrowLeft size={20} />
            </button>
            <span aria-live="polite">{page} / 2</span>
            <button
              type="button"
              aria-label="Page suivante"
              aria-disabled={page === 2}
              onClick={() => setPage(2)}
            >
              <ArrowRight size={20} />
            </button>
            <button
              type="button"
              aria-label={zoom ? "Réduire la page" : "Agrandir la page"}
              onClick={() => setZoom(!zoom)}
            >
              {zoom ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
            </button>
            <a
              href="/assets/studio/engagement-editeur.pdf"
              target="_blank"
              rel="noopener"
            >
              Ouvrir le PDF <ArrowUpRight size={16} />
            </a>
            <button
              type="button"
              aria-label="Fermer l’attestation"
              onClick={() => dialog.current?.close()}
            >
              <X size={20} />
            </button>
          </div>
          <div className="reading-page" key={page}>
            <button
              type="button"
              className="reading-sheet"
              data-zoom={zoom}
              onClick={() => setZoom(!zoom)}
              aria-label={zoom ? "Réduire le document" : "Agrandir le document"}
            >
              <Image
                src={`/assets/studio/engagement-${page}.png`}
                loading="eager"
                width={1224}
                height={1584}
                alt={
                  page === 1
                    ? "Page 1. Client, logiciel et engagement de conformité."
                    : "Page 2. Conservation, archivage, documentation et conditions d’utilisation."
                }
              />
            </button>
          </div>
        </dialog>
      </section>
      <section
        className="story scene-people"
        id="fondateurs"
        aria-labelledby="founders-title"
        ref={people}
      >
        <div className="scene-body">
          <div className="founders-copy">
            <h2 id="founders-title">
              Global Cluster est né de l’association{" "}
              <span>d’un expert-comptable et d’un expert en informatique.</span>
            </h2>
            <p>
              <a href="https://annuaire.cn-onec.dz/experts/2387/am-lamine-zitouni-pasa-audit-services-algerie/details">
                Lamine Zitouni
              </a>{" "}
              et{" "}
              <a href="https://dz.linkedin.com/in/jamyl-sid-723820285">
                Jamyl Ryad Sid
              </a>{" "}
              ont fondé Global Cluster en Algérie pour rapprocher la gestion
              quotidienne des entreprises du travail de leur cabinet comptable.
            </p>
          </div>
        </div>
        <Algiers />
      </section>
    </>
  );
}
