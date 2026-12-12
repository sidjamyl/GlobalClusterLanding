"use client";
import Image from "next/image";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";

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

export function AssetRegister() {
  const [active, select] = useState(0);
  const asset = assets[active];
  const depreciation = (asset.price * 2) / asset.years;
  const balance = asset.price - depreciation;
  return (
    <div className="asset-register instrument">
      <div className="asset-list" role="group" aria-label="Immobilisations">
        {assets.map((item, i) => (
          <button
            key={item.ref}
            aria-pressed={i === active}
            onClick={() => select(i)}
          >
            <Image
              src={`/assets/studio/${i + 1}.webp`}
              width={56}
              height={56}
              alt=""
            />
            <span>{item.short}</span>
          </button>
        ))}
      </div>
      <div className="asset-file" aria-live="polite">
        <div className="asset-scene">
          <span>
            {asset.ref} / {asset.site}
          </span>
          <Image
            key={active}
            src={`/assets/studio/${active + 1}.webp`}
            width={300}
            height={300}
            alt={asset.name}
          />
        </div>
        <div className="asset-value">
          <h3>{asset.name}</h3>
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
              <path d="M1 4L299 61V65H1Z" fill="currentColor" opacity=".045" />
              <g style={{ transform: `scaleX(${2 / asset.years})` }}>
                <path
                  d={`M1 4L299 ${4 + 114 / asset.years}V65H1Z`}
                  fill="var(--signature-orange)"
                  opacity=".22"
                />
                <path
                  d={`M1 4L299 ${4 + 114 / asset.years}`}
                  fill="none"
                  stroke="var(--signature-orange)"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                />
              </g>
              <circle
                cx={598 / asset.years}
                cy={4 + 114 / asset.years}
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
            Valeur nette après 2 ans<strong>{dinars(balance)}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Bearing() {
  const [open, setOpen] = useState(true);
  return (
    <figure className="bearing" data-open={open}>
      <div className="bearing-view" aria-hidden="true">
        {[6, 7, 8].map((n) => (
          <div key={n} className="bearing-ring">
            <Image
              src={`/assets/studio/${n}.webp`}
              width={480}
              height={480}
              alt=""
            />
          </div>
        ))}
      </div>
      <figcaption>
        <span>
          Roulement à billes <small>PR-6205</small>
        </span>
        <button aria-pressed={open} onClick={() => setOpen(!open)}>
          {open ? <Minus /> : <Plus />}
          {open ? "Assembler" : "Vue éclatée"}
        </button>
      </figcaption>
    </figure>
  );
}

function Bulletin({ prime }: { prime: boolean }) {
  return (
    <div className="bulletin">
      <div className="statement-head">
        <strong>Bulletin de paie</strong>
        <span>Décembre 2026</span>
      </div>
      <div className="pay-name">
        Amel B.<span>Service commercial</span>
      </div>
      <dl>
        <div>
          <dt>Salaire de base</dt>
          <dd>75 000 DA</dd>
        </div>
        <div className={prime ? "bonus" : ""}>
          <dt>Prime du mois</dt>
          <dd>{prime ? "8 000" : "0"} DA</dd>
        </div>
      </dl>
      <div className="pay-total">
        Salaire brut<output>{prime ? "83 000" : "75 000"} DA</output>
      </div>
    </div>
  );
}

export function Payroll() {
  const [prime, setPrime] = useState(false);
  return (
    <div className="pay-demo instrument">
      <div
        className="pay-sheet"
        onPointerMove={(event) => {
          if (event.pointerType !== "mouse") return;
          const rect = event.currentTarget.getBoundingClientRect();
          const x = event.clientX - rect.left,
            y = event.clientY - rect.top;
          event.currentTarget.style.setProperty("--x", x + "px");
          event.currentTarget.style.setProperty("--y", y + "px");
        }}
      >
        <Bulletin prime={prime} />
        <div className="lens" aria-hidden="true">
          <div>
            <Bulletin prime={prime} />
          </div>
        </div>
      </div>
      <button
        role="switch"
        aria-checked={prime}
        onClick={() => setPrime(!prime)}
      >
        <span />
        Prime de 8 000 DA
      </button>
    </div>
  );
}
