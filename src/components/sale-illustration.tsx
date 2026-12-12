import { useId } from "react";

const documents = [
  ["Devis", "DV-018", "10 × 12 000 DA", "120 000 DA"],
  ["Commande", "BC-483", "Devis DV-018", "120 000 DA"],
  ["Facture", "FA-024", "Commande BC-483", "120 000 DA"],
  ["Virement", "VR-061", "Facture FA-024", "80 000 DA"],
  ["Banque", "VR-061", "Journal de banque", "80 000 DA"],
];

// One illustration per operation. The same paper follows the sale.
export function SaleIllustration({ step }: { step: number }) {
  const hatch = useId();
  const [name, ref, line, total] = documents[step];
  return (
    <svg
      viewBox="0 0 580 360"
      className="sale-plate"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={hatch}
          width="4"
          height="4"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(32)"
        >
          <path d="M0 0V4" strokeWidth=".85" />
        </pattern>
      </defs>
      <g strokeWidth=".7" opacity=".45" strokeDasharray="2 5">
        <path d="M0 180H580M66 70H510L562 180L510 290H66L18 180ZM66 70V290M510 70V290M290 18V342" />
      </g>
      <g transform="translate(78 104) skewY(6)">
        <g className="back-paper">
          <rect
            x="-7"
            y="6"
            width="147"
            height="144"
            rx="8"
            fill={`url(#${hatch})`}
          />
          <rect width="146" height="144" rx="8" fill="var(--sheet)" />
          <path d="M0 20H146" />
          {[10, 17, 24].map((x) => (
            <circle key={x} cx={x} cy="10" r="1.5" />
          ))}
          {step === 0 ? (
            <g transform="translate(24 43)">
              <path d="M0 5H92L97 11V52H0Z" fill={`url(#${hatch})`} />
              <rect width="93" height="48" rx="4" fill="var(--sheet)" />
              <path d="M17 49V76M77 49V76M23 49V77M83 49V77M14 78H26M74 78H86M7 6H84M8 54H90" />
              <path
                className="ink"
                d="M7 18H86M17 13L7 18L17 23M76 13L86 18L76 23"
              />
            </g>
          ) : step === 1 ? (
            <g transform="translate(25 36)">
              <path d="M1 22L48 0L95 22L48 45ZM1 22V72L48 95L95 72V22M48 45V95M64 74L85 64" />
              <path
                className="ink"
                d="M19 14L67 36V53L78 48V31L30 9Z"
                fill="var(--sheet)"
              />
            </g>
          ) : step === 2 ? (
            <g transform="translate(19 36)">
              <rect width="102" height="76" rx="6" />
              <path d="M0 10L51 48L102 10M1 73L38 39M101 73L65 39" />
              <path className="ink" d="M65 66H110M101 57L110 66L101 75" />
            </g>
          ) : (
            <g transform="translate(20 37)">
              <path d="M0 25L50 0L100 25ZM5 30H95M4 78H96M0 84H100" />
              <circle cx="50" cy="15" r="4" />
              {[12, 35, 58, 81].map((x) => (
                <rect
                  key={x}
                  x={x}
                  y="35"
                  width="7"
                  height="38"
                  fill={`url(#${hatch})`}
                />
              ))}
            </g>
          )}
        </g>
      </g>
      <g transform="translate(219 65) skewY(-6)">
        <g className="paper-stack">
          {[14, 7].map((x) => (
            <rect
              key={x}
              x={x}
              y={x}
              width="185"
              height="244"
              rx="7"
              fill={`url(#${hatch})`}
            />
          ))}
          <path
            fill="var(--sheet)"
            d="M7 0H147L185 38V237Q185 244 178 244H7Q0 244 0 237V7Q0 0 7 0Z"
          />
          <path d="M147 0V31Q147 38 154 38H185" fill={`url(#${hatch})`} />
          <text x="17" y="36" fontSize="20" fontWeight="550">
            {name}
          </text>
          <text x="18" y="54" fontSize="10">
            {ref}
          </text>
          <path
            className="trace"
            d="M17 69H168M17 84H102M17 92H77M18 146H166M18 191H166"
          />
          <text x="18" y="126" fontSize="13">
            {line}
          </text>
          <text x="18" y="176" fontSize="20" fontWeight="550">
            {total}
          </text>
          <path
            className="trace ink"
            d="M103 220Q143 191 119 220Q151 197 132 219L148 212Q147 218 168 215"
          />
        </g>
      </g>
      <g transform="translate(391 151) skewY(5)">
        <g className="detail-slip">
          <rect
            x="4"
            y="5"
            width="136"
            height="107"
            rx="8"
            fill={`url(#${hatch})`}
          />
          <rect width="136" height="107" rx="8" fill="var(--sheet)" />
          {step === 0 ? (
            <g>
              <text x="14" y="26" fontSize="12">
                Quantité
              </text>
              <text x="68" y="78" textAnchor="middle" fontSize="32">
                10
              </text>
              <path className="trace ink" d="M15 66H31M105 66H121M113 58V74" />
            </g>
          ) : step === 1 ? (
            <g>
              <circle cx="68" cy="40" r="23" />
              <path
                className="trace ink"
                strokeWidth="3"
                d="M55 41L64 49L81 31"
              />
              <text x="68" y="88" textAnchor="middle" fontSize="13">
                Confirmée
              </text>
            </g>
          ) : step === 2 ? (
            <g>
              <text x="14" y="25" fontSize="12">
                À recevoir
              </text>
              <text x="14" y="55" fontSize="19">
                120 000 DA
              </text>
              {Array.from({ length: 29 }, (_, i) => (
                <path
                  key={i}
                  d={`M${15 + i * 3.7} 69v20`}
                  strokeWidth={i % 3 === 0 ? 2.7 : 1}
                />
              ))}
            </g>
          ) : step === 3 ? (
            <g>
              <text x="14" y="25" fontSize="12">
                Solde client
              </text>
              <text x="14" y="55" fontSize="19">
                40 000 DA
              </text>
              <path d="M16 79H118" strokeWidth="5" opacity=".15" />
              <path className="trace ink" d="M16 79H84" strokeWidth="5" />
            </g>
          ) : (
            <g fontSize="11">
              <text x="12" y="23">
                Débit
              </text>
              <text x="124" textAnchor="end" y="23">
                Crédit
              </text>
              <path className="trace ink" d="M10 34H126M68 34V96" />
              <text x="12" y="53">
                Banque
              </text>
              <text x="124" y="53" textAnchor="end">
                Client
              </text>
              <text x="12" y="78" fontSize="13">
                80 000
              </text>
              <text x="124" textAnchor="end" y="78" fontSize="13">
                80 000
              </text>
            </g>
          )}
        </g>
      </g>
    </svg>
  );
}
