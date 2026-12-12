"use client";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const assets = [
  {
    name: "Moteur électrique",
    short: "Moteur",
    price: 600000,
    years: 5,
    site: "Atelier",
    ref: "IM-026",
  },
  {
    name: "Ordinateur portable",
    short: "Portable",
    price: 180000,
    years: 3,
    site: "Direction",
    ref: "IM-041",
  },
  {
    name: "Fauteuil de bureau",
    short: "Fauteuil",
    price: 65000,
    years: 5,
    site: "Accueil",
    ref: "IM-062",
  },
  {
    name: "Fourgon utilitaire",
    short: "Fourgon",
    price: 3200000,
    years: 5,
    site: "Logistique",
    ref: "IM-083",
  },
  {
    name: "Bâtiment administratif",
    short: "Bâtiment",
    price: 32000000,
    years: 20,
    site: "Alger",
    ref: "IM-007",
  },
];

function dinars(n: number) {
  return n.toLocaleString("fr-FR").replaceAll(" ", " ") + " DA";
}

const last = assets.length - 1;

export function AssetRegister() {
  const section = useRef<HTMLElement>(null);
  const scroll = useRef<ScrollTrigger | null>(null);
  const [inView, setInView] = useState(false);
  const [active, select] = useState(0);
  const previous = useRef(0);
  const asset = assets[active];
  const depreciation = (asset.price * 2) / asset.years;
  const portion = 2 / asset.years;
  const x = 1 + 298 * portion,
    y = 4 + 57 * portion;

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = section.current!;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion:no-preference)", () => {
      const observe = new IntersectionObserver(([entry]) =>
        setInView(entry.isIntersecting),
      );
      observe.observe(root);
      const update = ({ progress }: ScrollTrigger) =>
        select(Math.round(progress * last));
      // Measure the sticky stage itself so mobile browser bars don't offset the last item.
      scroll.current = ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: () =>
          "+=" +
          (root.offsetHeight -
            root.querySelector<HTMLElement>(".asset-stage")!.offsetHeight),
        onUpdate: update,
        onRefresh: update,
      });
      return () => {
        observe.disconnect();
        setInView(false);
        scroll.current = null;
      };
    });
    return () => media.revert();
  }, []);

  useLayoutEffect(() => {
    const root = section.current!;
    const from = previous.current;
    previous.current = active;
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion:no-preference)",
      () => {
        const direction = active < from ? -1 : 1;
        const models = root.querySelectorAll(".asset-model");
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        if (from !== active) {
          tl.fromTo(
            models[from],
            { autoAlpha: 1 },
            {
              autoAlpha: 0,
              yPercent: -direction * 39,
              scale: 0.69,
              rotation: -direction * 7,
              duration: 0.36,
              ease: "power2.in",
            },
            0,
          );
          tl.from(
            models[active],
            {
              autoAlpha: 0,
              yPercent: direction * 42,
              scale: 0.76,
              rotation: direction * 8,
              duration: 0.73,
            },
            0.14,
          )
            .from(
              ".asset-caption,.asset-value h3,.asset-value dd,.asset-total strong",
              { y: direction * 12, opacity: 0, duration: 0.44, stagger: 0.042 },
              0.08,
            )
            .from(
              ".asset-shadow",
              { scaleX: 0.45, opacity: 0.22, duration: 0.58 },
              0.14,
            );
          // Move the marker and the filled portion together along the depreciation line.
          const draw = { duration: 0.72, ease: "power2.inOut" };
          tl.from(
            ".elapsed path:first-child",
            { ...draw, attr: { d: "M1 4L1 4V65H1Z" } },
            0.13,
          )
            .from(
              ".elapsed path:last-child",
              { ...draw, attr: { d: "M1 4L1 4" } },
              0.13,
            )
            .from(
              ".asset-graph circle",
              { ...draw, attr: { cx: 1, cy: 4 } },
              0.13,
            );
        }
      },
      root,
    );
    return () => media.revert();
  }, [active]);

  function choose(i: number) {
    const trigger = scroll.current;
    if (trigger)
      window.scrollTo({
        top: trigger.start + ((trigger.end - trigger.start) * i) / last,
        behavior: "instant",
      });
    select(i);
  }
  return (
    <section
      id="assets"
      ref={section}
      className="asset-section"
      aria-labelledby="asset-title"
    >
      <div className="asset-stage">
        <div className="folio-shell">
          <div className="product-copy">
            <h2 id="asset-title">
              GC Assets <span>Vos immobilisations.</span>
            </h2>
            <p>
              Retrouvez un bien par famille ou par emplacement et consultez son
              plan d’amortissement.
            </p>
          </div>
          <div className="asset-register">
            <div
              className="asset-list"
              role="group"
              aria-label="Immobilisations"
            >
              {assets.map((item, i) => (
                <button
                  type="button"
                  key={item.ref}
                  aria-pressed={i === active}
                  aria-current={i === active ? "step" : undefined}
                  data-past={i < active}
                  onClick={() => choose(i)}
                  onKeyDown={(e) => {
                    const offset = {
                      ArrowLeft: -1,
                      ArrowRight: 1,
                      ArrowUp: -1,
                      ArrowDown: 1,
                    }[e.key];
                    if (!offset) return;
                    e.preventDefault();
                    const next = (i + offset + assets.length) % assets.length;
                    choose(next);
                    e.currentTarget.parentElement
                      ?.querySelectorAll("button")
                      [next]?.focus({ preventScroll: true });
                  }}
                >
                  <i aria-hidden="true" />
                  <Image
                    src={`/assets/studio/${i + 1}.webp`}
                    width={64}
                    height={64}
                    alt=""
                  />
                  <span>{item.short}</span>
                </button>
              ))}
            </div>
            <div className="asset-scene" aria-hidden="true">
              <div className="asset-shadow" />
              {assets.map((item, i) => (
                <div
                  className="asset-model"
                  data-selected={active === i}
                  key={item.ref}
                >
                  <Image
                    src={`/assets/studio/${i + 1}.webp`}
                    width={720}
                    height={720}
                    alt=""
                  />
                  {inView && i === active && (
                    <Image
                      className="turntable"
                      src={`/assets/studio/turn-${i + 1}.webp`}
                      width={520}
                      height={520}
                      alt=""
                      unoptimized
                      onLoad={(e) =>
                        e.currentTarget.setAttribute("data-ready", "true")
                      }
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="asset-value" aria-live="polite" aria-atomic="true">
              <div>
                <h3>{asset.name}</h3>
                <p className="asset-caption">
                  {asset.ref} / {asset.site}
                </p>
              </div>
              <dl>
                <div>
                  <dt>Acquisition</dt>
                  <dd>{dinars(asset.price)}</dd>
                </div>
                <div>
                  <dt>Amortissement sur 2 ans</dt>
                  <dd>{dinars(depreciation)}</dd>
                </div>
              </dl>
              <div className="asset-graph">
                <svg
                  viewBox="0 0 300 65"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M1 4L299 61"
                    stroke="currentColor"
                    fill="none"
                    strokeDasharray="3 4"
                  />
                  <path
                    d="M1 4L299 61V65H1Z"
                    fill="currentColor"
                    opacity=".045"
                  />
                  <g className="elapsed" key={asset.ref}>
                    <path
                      d={`M1 4L${x} ${y}V65H1Z`}
                      fill="var(--signature-orange)"
                      opacity=".22"
                    />
                    <path
                      d={`M1 4L${x} ${y}`}
                      fill="none"
                      stroke="var(--signature-orange)"
                      strokeWidth="2"
                      vectorEffect="non-scaling-stroke"
                    />
                  </g>
                  <circle
                    key={asset.name}
                    cx={x}
                    cy={y}
                    r="4"
                    fill="var(--signature-orange)"
                  />
                </svg>
                <div>
                  <span>Achat</span>
                  <span>{asset.years} ans</span>
                </div>
              </div>
              <div className="asset-total">
                Valeur nette après 2 ans
                <strong>{dinars(asset.price - depreciation)}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="step-snaps" aria-hidden="true">
        {assets.map((a) => (
          <i key={a.ref} />
        ))}
      </div>
    </section>
  );
}
