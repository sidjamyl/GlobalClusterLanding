"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { SaleIllustration } from "./sale-illustration";

const steps = [
  ["Devis", "Chiffrer la demande.", "Un atelier demande dix lampes articulées. Le devis précise la quantité, le prix proposé et le montant de la vente."],
  ["Commande", "Confirmer la vente.", "Le client accepte le devis. La commande fixe les articles et les quantités à préparer."],
  ["Livraison", "Suivre les articles livrés.", "Les dix lampes quittent l’atelier. Le bon de livraison accompagne les colis et détaille ce que le client reçoit."],
  ["Facturation", "Établir la facture.", "La facture porte sur 120 000 DA. Ce montant entre dans les créances à suivre jusqu’au règlement du client."],
  ["Encaissement", "Retrouver le solde.", "Le client verse 80 000 DA. Sur cette facture de 120 000 DA, il reste 40 000 DA à recevoir."],
];

export function SaleStory() {
  const section = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const scroll = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);
    const media = gsap.matchMedia();
    media.add("(min-width: 880px) and (min-height: 630px) and (prefers-reduced-motion: no-preference)", () => {
      const trigger = ScrollTrigger.create({
        trigger: section.current, start: "top top", end: "bottom bottom",
        onUpdate: self => setActive(Math.round(self.progress * (steps.length - 1))),
      });
      scroll.current = trigger;
      return () => { scroll.current = null; };
    });
    return () => media.revert();
  }, []);
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const drawing = scene.current!;
      const timeline = gsap.timeline({scrollTrigger:{trigger:drawing,start:"top 92%",once:true}});
      const stamp = drawing.querySelector(".stamp");
      const lamp = drawing.querySelector(".packing-lamp");
      const receipt = drawing.querySelector(".receipt-mark");
      timeline.from(drawing.querySelectorAll(".plate-object > g"), { y: 7, opacity: .35, duration: .52, stagger: .08 })
        .from(drawing.querySelectorAll(".plate-object path:not(.ink-fill)"), { drawSVG: "0%", duration: .65, stagger: {amount:.38}, ease:"power2.out" }, 0)
        .from(drawing.querySelectorAll(".plate-object text"), {opacity:0, duration:.28, stagger:.018}, .28)
        .from(drawing.querySelectorAll(".plate-caption"), {opacity:.3, y:6, duration:.4}, 0);
      if (stamp) timeline.from(stamp,{scale:1.55,opacity:0,transformOrigin:"50% 50%",duration:.32,ease:"back.out(1.35)"},.52);
      if (lamp) timeline.from(lamp,{y:-48,rotation:-7,transformOrigin:"50% 85%",duration:.85,ease:"power3.out"},.14);
      if (receipt) timeline.from(receipt,{scale:.1,transformOrigin:"50% 50%",duration:.38,ease:"back.out(1.7)"},.48);
      if (active > 0) timeline.fromTo(section.current!.querySelector(".ruler-cursor"),{scaleX:1.23},{scaleX:1,transformOrigin:"50% 50%",duration:.5,ease:"power2.out"},0);
    });
    return () => media.revert();
  }, [active]);
  function go(index:number) {
    const trigger = scroll.current;
    if (trigger) window.scrollTo({top: trigger.start + (trigger.end - trigger.start) * index / (steps.length - 1), behavior:"instant"});
    setActive(index);
  }
  return <section className="sale-story" ref={section} aria-labelledby="sale-title">
    <div className="sale-sticky"><div className="sale-inner">
      <div className="folio-kicker">GC Suite <i/> Gestion commerciale</div>
      <h2 id="sale-title">Une vente, <em>cinq étapes.</em></h2>
      <div className="sale-ruler" aria-label="Étapes de la vente" role="group">
        <span aria-hidden="true" className="ruler-cursor" style={{left:`calc(${active*20}% + 3px)`}}/>
        {steps.map(([name],i)=><button type="button" key={name} onClick={()=>go(i)} aria-pressed={i===active}><b>0{i+1}</b><span>{name}</span></button>)}
      </div>
      <div className="sale-frame" ref={scene}>
        <div className="sale-frame-copy"><small>Lampe d’atelier / A–17</small><div className="plate-caption" aria-live="polite"><h3>{steps[active][1]}</h3><p>{steps[active][2]}</p></div>
        <div className="plate-nav"><button onClick={()=>go(active-1)} disabled={active===0} aria-label="Étape précédente"><ArrowLeft/></button><button onClick={()=>go(active+1)} disabled={active===4} aria-label="Étape suivante"><ArrowRight/></button></div></div>
        <div className="plate-mount"><SaleIllustration step={active}/><div className="plate-legend"><span>GC / Atelier</span><span>Fig. 0{active+1} — {steps[active][0]}</span></div></div>
      </div>
    </div></div>
  </section>;
}
