import type { Metadata } from "next";
import Image from "next/image";
import { DitherField } from "@/components/dither-field";
import { PageGrain } from "@/components/page-grain";
import { AmberApps } from "@/components/amber-apps";
import { AmberEntrance } from "@/components/amber-entrance";
import { DemoForm } from "@/components/amber-motion";
import { IntroStatement } from "@/components/intro-statement";
import { SaleStory } from "@/components/sale-story";
import { ProductExhibits } from "@/components/product-exhibits";
import { Commitment } from "@/components/commitment";
import { SceneField } from "@/components/scene-motion";
import "./folio.css";
import "./story.css";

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
      <section id="accueil" className="landing-hero" aria-labelledby="amber-title">
        <div className="hero-current" aria-hidden="true">
          <DitherField />
        </div>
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
      <div className="landing-flow">
        <AmberApps />
        <PageGrain />

        <section className="customer-band" aria-label="Références clients">
          <div className="client-viewport">
            <input
              className="client-toggle"
              type="checkbox"
              aria-label="Mettre en pause le défilement des logos"
            />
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
        <IntroStatement />
        <div>
          <SaleStory />
          <ProductExhibits />
        </div>
        <Commitment />
        <section id="demo" className="folio-cta">
          <SceneField edge="footer" />
          <div className="folio-shell">
            <h2>Et dans votre entreprise ?</h2>
            <p>
              Choisissez une opération que vous réalisez chaque mois. Nous vous
              la montrons dans Global Cluster.
            </p>
            <DemoForm />
          </div>
        </section>
      </div>
    </div>
  );
}
