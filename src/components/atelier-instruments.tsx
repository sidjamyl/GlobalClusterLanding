"use client";
import Image from "next/image";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";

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
