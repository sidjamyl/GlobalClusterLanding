"use client";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RotateCcw } from "lucide-react";

export function Payroll() {
  const ref = useRef<HTMLDivElement>(null);
  const replay = useRef<gsap.core.Timeline | null>(null);
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const node = ref.current!;
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion:no-preference)",
      () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: node,
            start: "top 73%",
            toggleActions: "play pause resume reset",
          },
        });
        replay.current = tl;
        tl.fromTo(
          ".punch-paper",
          { y: 142 },
          { y: 92, duration: 0.48, ease: "power3.out" },
          0,
        )
          .fromTo(
            ".hour",
            { rotation: 240, svgOrigin: "164 280" },
            { rotation: 480, duration: 2.9, ease: "power1.inOut" },
            0,
          )
          .to(
            ".minute",
            {
              rotation: 2880,
              svgOrigin: "164 280",
              duration: 2.9,
              ease: "power1.inOut",
            },
            0,
          );
        node.querySelectorAll(".days g").forEach((row, i) => {
          const at = 0.5 + i * 0.5;
          tl.to(
            ".punch-paper",
            { y: (4 - i) * 18, duration: 0.38, ease: "power3.out" },
            at,
          ).from(row, { opacity: 0, duration: 0.12 }, at + 0.14);
        });
        tl.from(
          ".punch-check",
          {
            svgOrigin: "229 65",
            scale: 2,
            opacity: 0,
            duration: 0.28,
            ease: "power3.in",
          },
          2.91,
        ).from(
          ".slip",
          {
            svgOrigin: "313 345",
            x: -90,
            y: 18,
            scale: 0.5,
            rotation: -17,
            opacity: 0,
            duration: 0.88,
            ease: "power3.out",
          },
          3.25,
        );
        return () => {
          replay.current = null;
        };
      },
      node,
    );
    return () => media.revert();
  }, []);
  return (
    <div ref={ref} className="punch-clock">
      <svg
        viewBox="0 0 460 475"
        role="img"
        aria-label="Une pointeuse imprime cinq journées de huit heures sur la fiche d’Amel. Le bulletin reprend les quarante heures de la semaine."
      >
        <defs>
          <linearGradient id="payroll-orange" x2=".28" y2="1">
            <stop stopColor="#ff9b54" />
            <stop offset=".18" stopColor="#ff6518" />
            <stop offset=".8" stopColor="#f44a06" />
            <stop offset="1" stopColor="#c93100" />
          </linearGradient>
          <linearGradient id="payroll-rim" x2="0" y2="1">
            <stop stopColor="white" />
            <stop offset=".45" stopColor="#b6b6b6" />
            <stop offset=".6" stopColor="#777" />
            <stop offset="1" stopColor="#eee" />
          </linearGradient>
          <linearGradient id="payroll-sheet" x2=".05" y2="1">
            <stop stopColor="white" />
            <stop offset=".7" stopColor="#fefefe" />
            <stop offset="1" stopColor="#eaeaea" />
          </linearGradient>
          <linearGradient id="payroll-side" x2="0" y2="1">
            <stop stopColor="#ff8335" />
            <stop offset=".28" stopColor="#c23804" />
            <stop offset="1" stopColor="#832300" />
          </linearGradient>
          <linearGradient id="payroll-dark" x2="0" y2="1">
            <stop stopColor="#515151" />
            <stop offset=".5" stopColor="#181818" />
            <stop offset="1" stopColor="#363636" />
          </linearGradient>
          <pattern
            id="payroll-grid"
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
          >
            <path d="M0 0L8 8" stroke="#181818" opacity=".038" />
          </pattern>
          <pattern
            id="payroll-holes"
            width="10"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="5" cy="8" r="2.6" fill="#ccc" />
          </pattern>
          <filter
            id="payroll-shadow"
            x="-60%"
            width="220%"
            y="-60%"
            height="240%"
          >
            <feDropShadow
              dx="3"
              dy="10"
              stdDeviation="10"
              floodColor="#3d1909"
              floodOpacity=".16"
            />
          </filter>
          <filter id="payroll-blur">
            <feGaussianBlur stdDeviation="8" />
          </filter>
          <clipPath id="payroll-feed">
            <rect width="380" height="202" />
          </clipPath>
        </defs>
        <ellipse
          cx="198"
          cy="423"
          rx="147"
          ry="15"
          opacity=".16"
          filter="url(#payroll-blur)"
        />
        <g transform="rotate(-5 178 295)">
          <rect
            x="64"
            y="387"
            width="42"
            height="27"
            rx="7"
            fill="url(#payroll-dark)"
          />
          <rect
            x="231"
            y="387"
            width="44"
            height="27"
            rx="7"
            fill="url(#payroll-dark)"
          />
          <path
            d="M40 204Q40 181 62 174L87 164Q91 162 106 162H287Q308 162 310 187V366Q309 381 298 387L273 401H65Q40 401 40 380Z"
            fill="url(#payroll-side)"
            stroke="#af3100"
            strokeWidth="1.5"
          />
          <path
            d="M53 182L85 165Q91 162 106 162H287Q302 162 307 175L278 193H54Z"
            fill="#ff8e4a"
          />
          <rect x="57" y="172" width="225" height="23" rx="9" fill="#b13f0f" />
          <rect x="63" y="175" width="213" height="16" rx="7" fill="#201911" />
          <g clip-path="url(#payroll-feed)">
            <g className="punch-paper">
              <path
                d="M76 220V45L92 29H237L253 45V220Z"
                fill="url(#payroll-sheet)"
                stroke="#bdbdbd"
              />
              <path
                d="M86 82H244M86 104H244M86 122H244M86 140H244M86 158H244M86 176H244M130 82V190M204 82V190"
                stroke="#ccc"
                strokeWidth=".8"
              />
              <text
                x="88"
                y="56"
                fontSize="16"
                fill="#181818"
                fontWeight="bold"
                letterSpacing="-.7"
              >
                Amel B.
              </text>
              <text x="88" y="73" fontSize="11.5" fill="#666">
                Fiche de pointage
              </text>
              <path
                d="M208 47h32m-32 4h32m-32 4h32"
                stroke="#fb5713"
                strokeWidth="2.5"
              />
              <g className="days" fontSize="11.5" fill="#242424">
                {["Dim.", "Lun.", "Mar.", "Mer.", "Jeu."].map((day, i) => (
                  <g key={day} transform={`translate(0 ${98 + 18 * i})`}>
                    <text x="89">{day}</text>
                    <text x="138" fontFamily="monospace">
                      08 – 16
                    </text>
                    <text x="211" fontFamily="monospace">
                      8 h
                    </text>
                  </g>
                ))}
              </g>
              <g className="punch-check">
                <circle
                  cx="229"
                  cy="65"
                  r="12"
                  stroke="#f5560c"
                  strokeWidth="2"
                  fill="#fff"
                />
                <path
                  d="M222 65l5 5 9-10"
                  fill="none"
                  stroke="#f5560c"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                />
              </g>
            </g>
          </g>
          <rect
            x="38"
            y="183"
            width="248"
            height="220"
            rx="25"
            fill="url(#payroll-orange)"
            stroke="#be3500"
            strokeWidth="1.4"
          />
          <rect
            x="40"
            y="185"
            width="244"
            height="216"
            rx="23"
            fill="url(#payroll-grid)"
            stroke="#ffb88a"
            strokeWidth="1.3"
          />
          <path
            d="M62 192H258"
            stroke="#ffa669"
            strokeLinecap="round"
            strokeWidth="3"
          />
          <g fill="#a6370b" stroke="#ffac84" strokeWidth="1.3">
            <circle cx="60" cy="208" r="5" />
            <circle cx="264" cy="208" r="5" />
            <circle cx="60" cy="380" r="5" />
            <circle cx="264" cy="380" r="5" />
          </g>
          <path
            d="M57 208h6m198 0h6M57 380h6m198 0h6"
            stroke="#74290b"
            strokeWidth="2"
          />
          <circle cx="164" cy="283" r="78" fill="#98300d" />
          <circle
            cx="164"
            cy="280"
            r="78"
            fill="url(#payroll-rim)"
            stroke="#993610"
          />
          <circle cx="164" cy="280" r="73" fill="url(#payroll-dark)" />
          <circle cx="164" cy="280" r="65.5" fill="#fafafa" />
          <g>
            {Array.from({ length: 60 }, (_, i) => (
              <path
                key={i}
                d={i % 5 ? "M164 220v4" : "M164 220v9"}
                stroke="#222"
                strokeWidth={i % 5 ? 1 : 3}
                transform={`rotate(${i * 6} 164 280)`}
              />
            ))}
          </g>
          <g stroke="#191919" strokeLinecap="round">
            <path
              className="hour"
              d="M164 280V249"
              strokeWidth="7"
              transform="rotate(120 164 280)"
            />
            <path className="minute" d="M164 286V234" strokeWidth="4" />
          </g>
          <circle cx="164" cy="280" r="5" fill="#ff5c0d" />
          <path
            d="M164 291V229"
            stroke="#ff5c0d"
            strokeWidth="1.4"
            transform="rotate(78 164 280)"
          />
          <rect x="101" y="368" width="126" height="18" rx="6" fill="#9d3206" />
          <path
            d="M112 375H216"
            stroke="#efe7e0"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M293 211v91m6-94v91m6-94v91"
            stroke="#8f2803"
            strokeWidth="2.5"
          />
        </g>
        <g className="slip" filter="url(#payroll-shadow)">
          <g transform="rotate(8 330 300)">
            <rect
              x="247"
              y="198"
              width="186"
              height="224"
              rx="3"
              fill="url(#payroll-sheet)"
              stroke="#c6c6c6"
            />
            <rect
              x="247"
              y="198"
              width="10"
              height="224"
              fill="url(#payroll-holes)"
            />
            <path d="M262 199V421" stroke="#aaa" strokeDasharray="3 3" />
            <text
              x="273"
              y="230"
              fill="#181818"
              fontSize="18"
              fontWeight="bold"
              letterSpacing="-1"
            >
              Bulletin de paie
            </text>
            <text x="273" y="251" fill="#444" fontSize="13">
              Amel B.
            </text>
            <path d="M273 265H419M273 349H419" stroke="#ccc" />
            <text x="273" y="292" fontSize="13" fill="#555">
              Heures de la semaine
            </text>
            <text
              x="273"
              y="332"
              className="hours"
              fontSize="37"
              fill="#191919"
              letterSpacing="-2"
              fontWeight="600"
            >
              40 h
            </text>
            <path
              d="M274 338H349"
              stroke="#ff571a"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M274 367H345m37 0h36m-144 13h68m40 0h36m-144 13h45m63 0h36"
              stroke="#d7d7d7"
              strokeWidth="4"
            />
          </g>
        </g>
      </svg>
      <button
        type="button"
        className="clock-replay"
        onClick={() => replay.current?.restart()}
        aria-label="Rejouer le pointage de la semaine"
      >
        <RotateCcw size={16} /> Rejouer
      </button>
    </div>
  );
}
