"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check, FileText } from "lucide-react";
import { AssetInstrument, Bearing } from "./atelier-instruments";

function ProductCopy({name,title,copy,href,action}:{name:string;title:string;copy:string;href?:string;action?:string}) {
  return <div className="product-copy"><div className="folio-kicker">{name}</div><h2>{title}</h2><p>{copy}</p>
    {href&&<Link className="folio-link" href={href}>{action}<ArrowUpRight size={16}/></Link>}</div>;
}

const screens = [
  {tab:"Comptabiliser",file:"suite-journal",alt:"Pièce commerciale dans GC Suite avec choix du journal et commande Comptabiliser.",note:"Le journal choisi sur la pièce détermine où retrouver l’écriture."},
  {tab:"Retrouver l’écriture",file:"suite-ecritures",alt:"Recherche d’écritures de GC Suite, avec filtres par journal, période, compte et numéro de pièce.",note:"Le journal, la période et le numéro de pièce permettent de retrouver les écritures."},
];
export function ProductExhibits() {
  const root=useRef<HTMLDivElement>(null);
  const [screen,setScreen]=useState(0);
  const [prime,setPrime]=useState(false);
  useLayoutEffect(()=>{
    gsap.registerPlugin(ScrollTrigger);
    const media=gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)",()=>{
      const el=root.current!;
      const section=el.querySelector("#suite")!;
      gsap.from(section.querySelector(".suite-screen"), {y:70,scale:.91,transformOrigin:"50% 70%",ease:"none", scrollTrigger:{trigger:section,start:"top 83%",end:"center 55%",scrub:.4}});
      el.querySelectorAll(".exhibit").forEach(row=>{
        gsap.from(row.querySelector(".instrument"),{y:26, opacity:.65,duration:.7,scrollTrigger:{trigger:row,start:"top 88%",once:true}});
        const rings=row.querySelectorAll(".bearing-ring");
        if(rings.length) gsap.from(rings,{x:(i:number)=>(1-i)*60,scrollTrigger:{trigger:row,start:"top 85%",end:"center 55%",scrub:.3}});
      });
      const connect=el.querySelector("#connect")!;
      const trail=gsap.timeline({scrollTrigger:{trigger:connect,start:"top 70%",once:true}});
      trail.from(connect.querySelector(".invoice-slip"),{y:28,rotation:-9,duration:.72,ease:"power3.out"})
        .from(connect.querySelectorAll(".doc-states li"),{y:6,opacity:0,stagger:.13,duration:.35},.35);
      const tax=el.querySelector("#tax")!;
      gsap.from(tax.querySelectorAll(".tax-entry b, .tax-total strong"),{y:9,opacity:.08,stagger:.18,duration:.6,scrollTrigger:{trigger:tax,start:"top 73%",once:true}});
    });
    return ()=>media.revert();
  },[]);
  const selected=screens[screen];
  return <div className="exhibits" ref={root}>
    <section className="suite-exhibit" id="suite"><div className="folio-shell">
      <ProductCopy name="GC Suite · Automatisations" title="De la pièce à l’écriture." copy="Choisissez le journal sur la pièce commerciale et lancez la comptabilisation. Retrouvez ensuite vos écritures par journal, compte ou numéro de pièce."/>
      <figure className="suite-screen"><div className="suite-chrome"><span className="window-lights" aria-hidden="true">● ● ●</span><strong>GC Suite</strong><span>Gestion & comptabilité</span></div>
        <div className="suite-switch" role="group" aria-label="Vues de GC Suite">{screens.map((s,i)=><button key={s.tab} aria-pressed={screen===i} onClick={()=>setScreen(i)}>{s.tab}</button>)}</div>
        <div className="suite-image"><Image src={`/assets/${selected.file}.webp`} width={1182} height={390} alt={selected.alt} sizes="(max-width: 760px) 94vw, 940px"/></div>
        <figcaption>{selected.note}</figcaption>
      </figure></div></section>
    <div className="product-gallery folio-shell">
    <section className="exhibit" id="connect"><ProductCopy name="GC Connect" title="Où en est ma facture fournisseur ?" copy="À la réception, au contrôle ou à l’approbation, retrouvez la pièce et le travail qui reste à faire."/>
      <figure className="instrument connect-instrument"><figcaption>Circuit documentaire <FileText size={17}/></figcaption><div className="invoice-slip"><small>Fournisseur · Exemple</small><strong>Facture 024</strong><div className="slip-rule"/><div>Fournitures d’atelier <b>48 000 DA</b></div></div>
      <ol className="doc-states"><li><Check size={14}/> Reçue</li><li className="current">À contrôler</li><li>À approuver</li></ol></figure></section>
    <section className="exhibit reverse" id="assets"><ProductCopy name="GC Assets" title="Que vaut encore cette machine ?" copy="Suivez chaque immobilisation depuis son acquisition. Faites glisser le repère pour voir la valeur nette évoluer au fil de son amortissement."/><AssetInstrument/></section>
    <section className="exhibit" id="tax"><ProductCopy name="GC Tax Reporting" title="De la balance au bilan." copy="Importez la balance, contrôlez les comptes et préparez vos états financiers et votre liasse fiscale." href="/solutions/etats-financiers" action="Découvrir les états financiers"/>
      <figure className="instrument tax-instrument"><figcaption>Extrait simplifié <span>Actif du bilan</span></figcaption><div className="tax-entry"><span>Matériel industriel</span><b>600 000</b></div><div className="tax-entry"><span>Amortissements cumulés</span><b>−240 000</b></div><div className="tax-total"><small>Valeur nette comptable</small><strong>360 000 <sup>DA</sup></strong></div></figure></section>
    <section className="exhibit reverse" id="payroll"><ProductCopy name="GC Payroll" title="Du mois travaillé au bulletin." copy="Préparez les variables du mois et retrouvez-les sur le bulletin du salarié. Essayez l’ajout d’une prime dans cet exemple." href="/solutions/paie-rh" action="Découvrir la paie"/>
      <figure className="instrument payroll-instrument"><figcaption>Bulletin de paie <span>Extrait illustratif</span></figcaption><div className="tax-entry"><span>Salaire de base</span><b>75 000 DA</b></div><div className="tax-entry"><span>Prime du mois</span><b>{prime?"8 000":"0"} DA</b></div>
      <div className="pay-actions"><button onClick={()=>setPrime(!prime)} aria-pressed={prime}>{prime?"Retirer la prime":"Ajouter une prime"}</button><output aria-live="polite">Brut <strong>{prime?"83 000":"75 000"} DA</strong></output></div></figure></section>
    <section className="exhibit" id="atelier"><ProductCopy name="Gestion PR" title="Les pièces de votre atelier." copy="Une référence identifie chaque pièce de rechange. Gestion PR s’adresse aux ateliers et aux usines qui gèrent ces pièces au quotidien." href="/solutions/gestion-pr" action="Découvrir Gestion PR"/>
      <figure className="instrument parts-instrument"><figcaption>Roulement à billes <span>Vue éclatée</span></figcaption><Bearing/></figure></section>
    </div>
  </div>;
}
