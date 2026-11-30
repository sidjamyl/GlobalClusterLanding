"use client";

import { useEffect, useId, useRef } from "react";

// Dither Wave artwork distributed by designs.here at /designs/dither-wave/.
const WAVE = "M-200 -60H1480V250C1380 215 1150 200 1040 250C960 290 940 330 860 350C700 395 560 400 420 360C280 320 120 300 -200 340Z";
const FOAM = "M-200 -60H1480V282C1380 247 1150 232 1040 282C960 322 940 362 860 382C700 427 560 432 420 392C280 352 120 332 -200 372Z";
const SOLID = "M-200 -60H1480V140C1380 105 1150 90 1040 140C960 180 940 220 860 240C700 285 560 290 420 250C280 210 120 190 -200 230Z";

export function DitherWaveArt({ animated = true, invoice = false }: { animated?: boolean; invoice?: boolean } = {}) {
  const id = useId();
  const artRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const art = artRef.current;
    if (!art || !animated) return;

    const observer = new IntersectionObserver(([entry]) => {
      art.dataset.tidePaused = String(entry.intersectionRatio < .3);
    }, { threshold: .3 });
    observer.observe(art);

    return () => observer.disconnect();
  }, [animated]);

  return (
    <svg ref={artRef} className="dh-wave-art" data-animated={animated} viewBox="0 0 1280 620" preserveAspectRatio="xMidYMin slice" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-sea`} x1="0" y1="0" x2="0" y2="600" gradientUnits="userSpaceOnUse">
          <stop className="dh-wave-deep" offset="0" />
          <stop className="dh-wave-shoulder" offset=".36" />
          <stop className="dh-wave-mid" offset=".66" />
          <stop className="dh-wave-pale" offset="1" />
        </linearGradient>
        <pattern id={`${id}-dots`} width="5" height="5" patternUnits="userSpaceOnUse">
          <rect width="3.6" height="3.6" fill="#fff" />
        </pattern>
        <filter id={`${id}-dither`} x="-10%" y="-20%" width="120%" height="160%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation="30" result="blur" />
          <feTurbulence type="fractalNoise" baseFrequency="0.21" numOctaves="1" seed="11" result="noise" />
          <feColorMatrix in="noise" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.7 0 0 0 -0.35" result="grain" />
          <feComposite in="blur" in2="grain" operator="arithmetic" k1="0" k2="1" k3="1" k4="-1" result="sum" />
          <feComponentTransfer in="sum">
            <feFuncA type="linear" slope="60" intercept="0" />
          </feComponentTransfer>
        </filter>
        <filter id={`${id}-soft`} x="-10%" y="-20%" width="120%" height="160%" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="22" />
        </filter>
        <mask id={`${id}-grid`} maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="520">
          <rect width="1280" height="520" fill={`url(#${id}-dots)`} />
        </mask>
        <mask id={`${id}-sea-mask`} maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="520" style={{ maskType: "alpha" }}>
          <g mask={`url(#${id}-grid)`}>
            <path filter={`url(#${id}-dither)`} fill="#fff" d={WAVE} />
          </g>
        </mask>
        <mask id={`${id}-foam-mask`} maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="520" style={{ maskType: "alpha" }}>
          <g mask={`url(#${id}-grid)`}>
            <path filter={`url(#${id}-dither)`} fill="#fff" d={FOAM} />
          </g>
        </mask>
      </defs>
      <g transform="translate(0 100)">
        <rect className="dh-wave-foam dh-wave-tide dh-wave-tide--slow" width="1280" height="520" mask={`url(#${id}-foam-mask)`} />
        <rect className="dh-wave-tide" width="1280" height="520" fill={`url(#${id}-sea)`} mask={`url(#${id}-sea-mask)`} />
        <path className="dh-wave-tide" filter={`url(#${id}-soft)`} fill={`url(#${id}-sea)`} d={SOLID} />
      </g>
      <rect className="dh-wave-top" width="1280" height="200" />
      {invoice && (
        <g className="wave-invoice-run">
          <g className="wave-invoice-rock">
            <path d="M-15-39h23l11 11V3h-34z" fill="#231812" opacity=".22" transform="translate(2 2)" />
            <path d="M-17-41H6l11 11V1h-34z" fill="#fffdf7" stroke="#291d18" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M6-41v11h11" fill="#f3e5d7" stroke="#291d18" strokeWidth="1.2" strokeLinejoin="round" />
            <text x="-12" y="-25" fill="#291d18" fontSize="5.5" fontWeight="700">FACTURE</text>
            <path d="M-12-19h24m-24 5h24m-24 5h11" stroke="#a59484" strokeWidth="1.5" />
            <path d="M4-9h8v5H4z" fill="var(--signature-orange)" />
          </g>
        </g>
      )}
    </svg>
  );
}
