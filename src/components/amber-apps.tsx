"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { ClusterSymbol } from "./cluster-symbol";
import { SceneField, useScene, type SceneAnimation } from "./scene-motion";
const openFolder: SceneAnimation = (tl, panel) => {
  const hero = panel.previousElementSibling;
  if (hero) {
    // GreenSock/bGRdvMy: pin the outgoing panel while the next travels over it.
    gsap
      .timeline({
        scrollTrigger: {
          trigger: hero,
          start: "bottom bottom",
          end: "bottom top",
          pin: true,
          pinSpacing: false,
          scrub: true,
          refreshPriority: 1,
        },
      })
      .to(hero.querySelector(".hero-copy"), {
        scale: 0.88,
        yPercent: -14,
        opacity: 0.14,
        ease: "none",
      });
  }
  tl.from(
    ".case",
    {
      duration: 1.1,
      yPercent: 36,
      rotationZ: 12,
      rotationX: 46,
      rotationY: 18,
      scale: 0.82,
      ease: "power3.out",
    },
    0,
  )
    .from(
      ".front",
      { duration: 0.95, rotationX: -1, ease: "power3.inOut" },
      0.28,
    )
    .fromTo(
      ".insert",
      { yPercent: 0, rotationZ: 0 },
      {
        yPercent: (i) => [-62, -38, -14][i],
        rotationZ: (i) => [9, 4, -1][i],
        rotationY: (i) => [0, 0, 0][i],
        duration: 1.22,
        ease: "power4.out",
        stagger: 0.13,
      },
      0.42,
    )
    .to(".gleam", { duration: 1.25, xPercent: 195, ease: "sine.inOut" }, 0.48)
    .from(".shadow", { duration: 1, scale: 0.5, opacity: 0.2 }, 0)
    .to(
      ".insert:nth-child(4)",
      { duration: 0.72, yPercent: -19, rotationZ: -3, ease: "power3.inOut" },
      2.35,
    )
    .to(
      ".case",
      { rotationZ: -4, rotationY: -8, duration: 1.8, ease: "sine.inOut" },
      1.75,
    )
    .to(
      ".insert:nth-child(4)",
      { duration: 0.8, yPercent: -14, rotationZ: -1, ease: "power3.inOut" },
      3.7,
    )
    .to(
      ".case",
      { rotationZ: -7, rotationY: -16, duration: 1.25, ease: "sine.inOut" },
      3.5,
    );
};
export function AmberApps() {
  const ref = useRef<HTMLElement>(null);
  useScene(ref, openFolder);
  return (
    <section
      ref={ref}
      id="applications"
      className="story scene-folder"
      aria-labelledby="apps-title"
    >
      <SceneField edge="folder" />
      <div className="scene-body">
        <div className="txt">
          <h2 id="apps-title">
            Un dossier <span>par société.</span>
          </h2>
          <p>
            Passez d’une société à l’autre depuis le même portail. Chaque
            dossier s’ouvre sur les applications disponibles pour votre équipe.
          </p>
        </div>
        <div className="art folderart" aria-hidden="true">
          <div className="shadow"></div>
          <div className="case">
            <div className="rear"></div>
            <div className="insert">
              <strong>
                <svg viewBox="0 0 24 24">
                  <path d="M5 3h10l4 4v14H5z M14 3v6h5 M8 17v-2m3 2v-5m3 5v-3" />
                </svg>
                GC Tax Reporting
              </strong>
            </div>
            <div className="insert">
              <strong>
                <svg viewBox="0 0 24 24">
                  <rect x="7" y="3" width="13" height="15" rx="2" />
                  <path d="M17 21H6q-3 0-3-3V8m8 0h5m-5 4h3" />
                </svg>
                GC Connect
              </strong>
            </div>
            <div className="insert">
              <strong>
                <svg viewBox="0 0 24 24">
                  <path d="M3 4q5-2 9 1q4-3 9-1v16q-5-2-9 0q-4-2-9 0zM12 5v15" />
                </svg>
                GC Suite
              </strong>
            </div>
            <div className="front">
              <div className="pocket">
                <ClusterSymbol />
                <strong>Atelier Atlas</strong>
                <div className="gleam"></div>
                <svg className="tactile">
                  <filter id="fibres">
                    <feTurbulence
                      type="fractalNoise"
                      baseFrequency=".7"
                      numOctaves="3"
                    />
                  </filter>
                  <rect width="100%" height="100%" filter="url(#fibres)" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
