"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./intro-statement.module.css";

const words = (
  "Global Cluster permet aux entreprises et aux cabinets comptables de gérer plusieurs sociétés depuis un même portail. " +
  "Pour chaque société, vous créez les factures, suivez les paiements, préparez la paie et tenez la comptabilité."
).split(" ");

export function IntroStatement() {
  const paragraph = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const text = paragraph.current!;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(text.children, {
        opacity: 0.19,
        ease: "none",
        duration: 3,
        stagger: 1,
        scrollTrigger: {
          trigger: text,
          start: "top 88%",
          end: "bottom 64%",
          scrub: true,
        },
      });
    });
    return () => media.revert();
  }, []);

  return (
    <div className={styles.statement}>
      <p ref={paragraph}>
        {words.map((word, index) => (
          <span key={index}>{word} </span>
        ))}
      </p>
    </div>
  );
}
