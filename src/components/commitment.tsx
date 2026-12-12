"use client";
import { useRef } from "react";
import { SceneField, useScene, type SceneAnimation } from "./scene-motion";
import { Algiers } from "./algiers";

const rollYear: SceneAnimation = (tl) => {
  tl.fromTo(
    ".year i",
    { yPercent: 0 },
    { yPercent: -300, duration: 1.55, stagger: 0.12, ease: "power3.inOut" },
    0,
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
        <SceneField edge="law" />
        <div className="scene-body">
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
            À partir du 1ᵉʳ janvier 2027, en cas de vérification générale ou
            ponctuelle de votre comptabilité informatisée, vous devrez présenter
            l’engagement de conformité de l’éditeur. Global Cluster vous le
            remet dès aujourd’hui.
          </p>
          <a
            href="https://www.joradp.dz/FTP/jo-francais/2025/F2025088.pdf#page=50"
            target="_blank"
            rel="noopener"
          >
            Loi de finances 2026, articles 74 et 109 ↗
          </a>
        </div>
      </section>
      <section
        className="story scene-people"
        id="fondateurs"
        aria-labelledby="founders-title"
        ref={people}
      >
        <SceneField edge="city" />
        <div className="scene-body">
          <div className="founders-copy">
            <h2 id="founders-title">
              Chez Global Cluster,{" "}
              <span>l’expert-comptable est aussi cofondateur.</span>
            </h2>
            <p>
              <a href="https://annuaire.cn-onec.dz/experts/2387/am-lamine-zitouni-pasa-audit-services-algerie/details">
                Lamine Zitouni
              </a>
              , expert-comptable, et{" "}
              <a href="https://dz.linkedin.com/in/jamyl-sid-723820285">
                Jamyl Ryad Sid
              </a>
              , développeur, ont fondé Global Cluster en Algérie.
            </p>
            <p>
              Leur façon de travailler se voit dans GC Connect. Le logiciel
              extrait les lignes d’écriture de la facture. Le comptable les
              vérifie avant d’approuver la pièce.
            </p>
          </div>
        </div>
        <Algiers />
      </section>
    </>
  );
}
