import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Pause } from "lucide-react";
import { AmberApps } from "@/components/amber-apps";
import { AmberEntrance } from "@/components/amber-entrance";
import { DemoForm } from "@/components/amber-motion";
import { SaleStory } from "@/components/sale-story";
import { ProductExhibits } from "@/components/product-exhibits";
import "./folio.css";

export const metadata: Metadata = {
  title: {absolute:"Global Cluster — La gestion de vos sociétés"},
  description:"Factures, immobilisations, paie et états financiers. Retrouvez les applications Global Cluster pour chaque société.",
  alternates:{canonical:"/"}
};

const references = [
  ["peri","PERI SARL"], ["hikma","Hikma Pharma Algeria"], ["cls-strategy","CLS & Strategy"],
  ["bma","BMA"], ["al-dar","Al Dar Al Arabia"], ["pasa","PASA Firm"], ["amlzi","Cabinet AMLZI"],
];

export default function Home(){
 return <div className="amber-home">
  <section className="landing-hero" aria-labelledby="amber-title">
    <div className="hero-tide" aria-hidden="true" />
    <div className="sheet hero-copy">
    <div><h1 id="amber-title"><span className="hero-word-mask"><span className="hero-word">Vos sociétés.</span></span><br/><span className="hero-inline-line"><span className="hero-word-mask"><span className="hero-word">Une</span></span>{" "}<AmberEntrance />{" "}<span className="hero-word-mask"><span className="hero-word">seule vue.</span></span></span></h1>
    <p data-hero-reveal>Une startup 100 % algérienne. Nos logiciels relient vos ventes,<br className="desktop-break"/> votre trésorerie et votre comptabilité.</p></div><div data-hero-reveal><DemoForm/></div>
  </div></section>
  <AmberApps />

  <section className="customer-band" aria-label="Références clients"><header><h2>Entreprises et cabinets sur Global Cluster</h2><label className="client-pause"><input type="checkbox" aria-label="Mettre en pause le défilement des logos"/><Pause size={13} aria-hidden="true"/></label></header>
    <div className="client-viewport"><div className="client-track">{[0,1].map(copy=><ul key={copy} aria-hidden={copy===1 || undefined}>{references.map(([id,name])=><li key={id}><Image src={`/assets/references/${id}.webp`} alt={name} width={130} height={65}/></li>)}</ul>)}</div></div>
  </section>
  <div id="applications"><SaleStory/><ProductExhibits/></div>
  <section className="legal-folio"><div className="folio-shell legal-layout"><div><div className="folio-kicker">Comptabilité informatisée · Algérie</div><h2>1<sup>er</sup> janvier 2027.</h2></div><div><h3>Ce qui change lors d’un contrôle.</h3><p>Lors d’une vérification de comptabilité informatisée, l’entreprise doit présenter un engagement de son éditeur et remettre une copie de ses fichiers d’écritures comptables selon les modalités prévues.</p><a className="folio-link" href="https://www.joradp.dz/FTP/jo-francais/2025/F2025088.pdf#page=50">Lire la loi de finances 2026 <ArrowUpRight size={16}/></a></div></div></section>
  <section className="people-folio folio-shell"><div className="folio-kicker">Les fondateurs</div><h2>La comptabilité rencontre<br/>l’informatique.</h2>
    <div className="people-pair"><article><div className="founder-seal" aria-hidden="true">LZ</div><div><h3>Lamine Zitouni</h3><p>Expert-comptable</p><a className="folio-link" href="https://annuaire.cn-onec.dz/experts/2387/am-lamine-zitouni-pasa-audit-services-algerie/details">Annuaire de la profession <ArrowUpRight size={14}/></a></div></article>
    <article><Image src="/assets/jamyl-sid.webp" width={132} height={132} alt="Jamyl Ryad Sid"/><div><h3>Jamyl Ryad Sid</h3><p>Développement logiciel</p><a className="folio-link" href="https://dz.linkedin.com/in/jamyl-sid-723820285">Profil LinkedIn <ArrowUpRight size={14}/></a></div></article></div>
  </section>
  <section className="folio-cta"><div className="folio-shell"><h2>Voyez Global Cluster<br/>sur un cas concret.</h2><DemoForm/></div></section>
 </div>
}
