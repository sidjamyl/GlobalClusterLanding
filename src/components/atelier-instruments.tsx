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
