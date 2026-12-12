import { useId } from "react";
export const sales = [
  [
    "Le devis.",
    "Un client demande dix bureaux à 12 000 DA chacun. Vous lui proposez un devis de 120 000 DA.",
    "Devis",
    "DV-018",
    "10 × 12 000 DA",
    "120 000 DA",
    "Quantité",
    "10 bureaux",
  ],
  [
    "La commande.",
    "Le client accepte le devis. Vous enregistrez sa commande pour les dix bureaux.",
    "Commande",
    "BC-483",
    "Devis DV-018",
    "120 000 DA",
    "Commande",
    "Confirmée",
  ],
  [
    "La facture.",
    "Vous facturez les dix bureaux. Le client vous doit désormais 120 000 DA.",
    "Facture",
    "FA-024",
    "Commande BC-483",
    "120 000 DA",
    "À recevoir",
    "120 000 DA",
  ],
  [
    "Le règlement.",
    "Un virement de 80 000 DA arrive. Il reste 40 000 DA à encaisser sur la facture.",
    "Virement",
    "VR-061",
    "Facture FA-024",
    "80 000 DA",
    "Solde client",
    "40 000 DA",
  ],
  [
    "L’écriture.",
    "Le règlement apparaît au débit du compte banque et au crédit du compte client.",
    "Banque",
    "VR-061",
    "Journal de banque",
    "80 000 DA",
    "Crédit client",
    "80 000 DA",
  ],
] as const;
export function SaleIllustration({ step }: { step: number }) {
  const hatch = useId(),
    pattern = "url(#" + hatch + ")";
  const [, , head, id, sub, amt, side, num] = sales[step];
  const figures = [
    <g key="0">
      <path d="M10 40h105l10 9H20zM20 49v10h105V49M22 59v48h6V59M117 59v48h6V59M11 40v10l9 9M12 50v47l9 10" />
      <path
        className="orange draw"
        d="M14 24h102m-8 -7 8 7 -8 7M22 17l-8 7 8 7"
      />
    </g>,
    <g key="1">
      <path d="M9 35l58-28 58 28-58 28z M9 35v54l58 29 58-29V35M67 63v55" />
      <path className="orange draw" d="M29 25l59 28v21l15-7V46L44 18z" />
      <path d="M23 77l21 11m-21-5 14 7" />
    </g>,
    <g key="2">
      <path d="M8 32h120v77H8zM8 32l60 47 60-47M8 109l44-43m76 43L84 66" />
      <path
        className="orange draw"
        d="M76 90h58m-9 -8 9 8 -9 8"
        strokeWidth="3"
      />
    </g>,
    <g key="3">
      <path d="M5 38L67 5l62 33zM9 45h116M9 100h116M4 108h126" />
      <rect x="15" y="51" width="13" height="43" fill={pattern} />
      <rect x="44" y="51" width="13" height="43" fill={pattern} />
      <rect x="74" y="51" width="13" height="43" fill={pattern} />
      <rect x="103" y="51" width="13" height="43" fill={pattern} />
    </g>,
    <g key="4">
      <path d="M5 23H131V106H5zM5 45H131M68 45V106M17 57h35M17 65h24M79 77h41M79 85h31" />
      <path className="orange draw" d="M19 93h30m33 0h34" />
    </g>,
  ];
  return (
    <svg className="plate" viewBox="0 0 564 404" aria-hidden="true">
      <defs>
        <pattern
          id={hatch}
          width="4.3"
          height="4.3"
          patternTransform="rotate(32)"
          patternUnits="userSpaceOnUse"
        >
          <path d="M0 0V5" strokeWidth="1" />
        </pattern>
      </defs>
      <path
        strokeDasharray="2 6"
        opacity=".36"
        strokeWidth=".8"
        d="M12 198H560M75 71H488L548 198 488 325H75L19 198ZM75 71V325M488 71V325M281 27V382"
      />
      <g transform="translate(39 111) skewY(6)">
        <g className="left item">
          <rect x="-7" y="7" width="162" height="161" rx="9" fill={pattern} />
          <rect width="162" height="161" rx="9" fill="var(--sheet)" />
          <path d="M0 23H162" />
          <circle cx="11" cy="12" r="2" />
          <circle cx="20" cy="12" r="2" />
          <circle cx="29" cy="12" r="2" />
          <g transform="translate(11 31)">{figures[step]}</g>
        </g>
      </g>
      <g transform="translate(186 74) skewY(-6)">
        <g className="source item">
          {[14, 7].map((x) => (
            <rect
              key={x}
              className="copy item"
              x={x}
              y={x}
              width="208"
              height="275"
              rx="8"
              fill={pattern}
            />
          ))}
          <path
            d="M8 0H164L208 44V267Q208 275 200 275H8Q0 275 0 267V8Q0 0 8 0"
            fill="var(--sheet)"
          />
          <path d="M164 0V44H208" fill={pattern} />
          <text fontSize="21" fontWeight="570" x="16" y="40">
            {head}
          </text>
          <text x="16" y="62" fontSize="12">
            {id}
          </text>
          <path
            className="draw"
            d="M16 82h175M16 102h82M16 112h52M16 159h175M16 211h175"
          />
          <text x="16" y="143" fontSize="15">
            {sub}
          </text>
          <text
            className="money item"
            x="15"
            y="193"
            fontSize="23"
            fontWeight="540"
          >
            {amt}
          </text>
          <path
            className="draw orange"
            strokeWidth="2.4"
            d="M86 246q27-29 17-2q35-25 16 -2l18-6q-5 8 44 6"
          />
        </g>
      </g>
      <g transform="translate(370 167) skewY(5)">
        <g className="right item">
          <rect x="5" y="5" width="160" height="114" rx="8" fill={pattern} />
          <rect width="160" height="114" rx="8" fill="var(--sheet)" />
          <text x="14" y="30" fontSize="14">
            {side}
          </text>
          <text x="14" y="65" fontSize="22" fontWeight="540">
            {num}
          </text>

          {step === 1 ? (
            <path
              className="orange draw"
              d="M112 87l9 9 21-23"
              strokeWidth="3"
            />
          ) : step === 2 ? (
            Array.from({ length: 34 }, (_, i) => (
              <path
                key={i}
                d={"M" + (15 + i * 3.85) + " 78v20"}
                strokeWidth={i % 3 === 0 ? 2.7 : 1.2}
              />
            ))
          ) : (
            <>
              <path stroke="var(--line)" strokeWidth="5" d="M15 88H144" />
              <path
                className="orange draw"
                strokeWidth="4"
                d={step === 3 ? "M15 88H101" : "M15 88H144"}
              />
            </>
          )}
        </g>
      </g>
      {step === 4 && (
        <g className="ledgerbook item">
          <g className="half item">
            <path d="M56 178H277V353Q181 331 56 347Z" fill={pattern} />
            <path
              d="M58 156Q184 137 277 166V343Q181 314 58 331Z"
              fill="var(--sheet)"
            />
            <text x="83" y="195" fontSize="16">
              Débit
            </text>
            <text x="83" y="242" fontSize="22" fontWeight="570">
              Banque
            </text>
            <path d="M83 205H256" />
          </g>
          <g className="half item">
            <path d="M277 178H498V347Q369 331 277 353Z" fill={pattern} />
            <path
              d="M277 166Q370 137 496 156V331Q373 314 277 343Z"
              fill="var(--sheet)"
            />
            <text x="302" y="195" fontSize="16">
              Crédit
            </text>
            <text x="302" y="242" fontSize="22" fontWeight="570">
              Client
            </text>
            <path d="M302 205H470" />
          </g>
          <text
            className="legnum item"
            x="83"
            y="284"
            fontSize="27"
            fontWeight="550"
          >
            80 000 DA
          </text>
          <text
            className="legnum item"
            x="302"
            y="284"
            fontSize="27"
            fontWeight="550"
          >
            80 000 DA
          </text>
          <path className="orange settle" d="M83 298H248" strokeWidth="3" />
          <path className="orange settle" d="M302 298H467" strokeWidth="3" />
        </g>
      )}
    </svg>
  );
}
