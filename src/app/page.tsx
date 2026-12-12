import type { Metadata } from "next";
import Image from "next/image";
import { DitherField } from "@/components/dither-field";
import { ArrowUpRight, Pause, Play, Plus } from "lucide-react";
import { AmberApps } from "@/components/amber-apps";
import { AmberEntrance } from "@/components/amber-entrance";
import { DemoForm } from "@/components/amber-motion";
import { SaleStory } from "@/components/sale-story";
import { ProductExhibits } from "@/components/product-exhibits";
import "./folio.css";

export const metadata: Metadata = {
  title: { absolute: "Global Cluster — La gestion de vos sociétés" },
  description:
    "Factures, immobilisations, paie et états financiers. Retrouvez les applications Global Cluster pour chaque société.",
  alternates: { canonical: "/" },
};

const references = [
  ["peri", "PERI SARL"],
  ["hikma", "Hikma Pharma Algeria"],
  ["cls-strategy", "CLS & Strategy"],
  ["bma", "BMA"],
  ["al-dar", "Al Dar Al Arabia"],
  ["pasa", "PASA Firm"],
  ["amlzi", "Cabinet AMLZI"],
];

export default function Home() {
  return (
    <div className="amber-home">
      <section className="landing-hero" aria-labelledby="amber-title">
        <DitherField />
        <div className="sheet hero-copy">
          <div>
            <h1 id="amber-title">
              <span className="hero-word-mask">
                <span className="hero-word">Vos sociétés.</span>
              </span>
              <br />
              <span className="hero-inline-line">
                <span className="hero-word-mask">
                  <span className="hero-word">Une</span>
                </span>{" "}
                <AmberEntrance />{" "}
                <span className="hero-word-mask">
                  <span className="hero-word">seule vue.</span>
                </span>
              </span>
            </h1>
            <p data-hero-reveal>
              Global Cluster, startup 100 % algérienne, réunit vos ventes, votre
              trésorerie et votre comptabilité.
            </p>
          </div>
          <div className="hero-actions" data-hero-reveal>
            <a className="button" href="#demo">
              Demander une démo
            </a>
            <a className="button secondary" href="#applications">
              Voir les applications
            </a>
          </div>
        </div>
      </section>
      <AmberApps />

      <section className="customer-band" aria-label="Références clients">
        <header>
          <h2>Entreprises et cabinets sur Global Cluster</h2>
          <label className="client-pause">
            <input
              type="checkbox"
              aria-label="Mettre en pause le défilement des logos"
            />
            <Pause size={13} aria-hidden="true" />
            <Play size={13} aria-hidden="true" />
          </label>
        </header>
        <div className="client-viewport">
          <div className="client-track">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1 || undefined}>
                {references.map(([id, name]) => (
                  <li key={id}>
                    <Image
                      src={`/assets/references/${id}.webp`}
                      alt={name}
                      width={130}
                      height={65}
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>
      <div>
        <SaleStory />
        <ProductExhibits />
      </div>
      <section className="legal-folio folio-shell">
        <div>
          <h2>Contrôle fiscal en 2027</h2>
          <a
            className="folio-link"
            href="https://www.joradp.dz/FTP/jo-francais/2025/F2025088.pdf#page=50"
          >
            Loi de finances 2026, art. 74 et 109 <ArrowUpRight size={16} />
          </a>
        </div>
        <div>
          <details open>
            <summary>
              Qui est concerné à partir du 1ᵉʳ janvier 2027 ?<Plus />
            </summary>
            <p>
              En Algérie, ces obligations concernent les contribuables qui
              tiennent leur comptabilité sur ordinateur et font l’objet d’une
              vérification générale ou ponctuelle de comptabilité.
            </p>
          </details>
          <details>
            <summary>
              Que demander à l’éditeur du logiciel ?<Plus />
            </summary>
            <p>
              Un engagement sur la conformité du logiciel comptable. Il porte
              notamment sur l’inaltérabilité, la sécurité, la conservation et
              l’archivage des données.
            </p>
          </details>
          <details>
            <summary>
              Quels fichiers remettre au vérificateur ?<Plus />
            </summary>
            <p>
              Dès la première intervention sur place, l’entreprise doit remettre
              une copie numérique des fichiers d’écritures comptables selon les
              spécifications fixées par arrêté.
            </p>
          </details>
        </div>
      </section>
      <section className="people-folio folio-shell">
        <h2>Les fondateurs de Global Cluster</h2>
        <div className="people-pair">
          <a href="https://annuaire.cn-onec.dz/experts/2387/am-lamine-zitouni-pasa-audit-services-algerie/details">
            <span>
              <strong>Lamine Zitouni</strong>Expert-comptable
            </span>
            <ArrowUpRight size={18} />
          </a>
          <a href="https://dz.linkedin.com/in/jamyl-sid-723820285">
            <Image src="/assets/jamyl-sid.webp" width={80} height={80} alt="" />
            <span>
              <strong>Jamyl Ryad Sid</strong>Développement logiciel
            </span>
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
      <section id="demo" className="folio-cta">
        <DitherField />
        <div className="folio-shell">
          <h2>Demandez une démo.</h2>
          <DemoForm />
        </div>
      </section>
    </div>
  );
}
