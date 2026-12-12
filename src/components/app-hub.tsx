"use client";

// Adapted from https://designs.here/designs/app-hub/
import { useLayoutEffect, useRef, useState } from "react";
import { ClusterSymbol } from "./cluster-symbol";

import { BookOpen, Files, Factory, ChartNoAxesCombined, ContactRound, Cog } from "lucide-react";

const defaults = [
  { name: "GC Suite", id: "suite", Icon: BookOpen },
  { name: "GC Connect", id: "connect", Icon: Files },
  { name: "GC Assets", id: "assets", Icon: Factory },
  { name: "GC Tax Reporting", id: "tax", Icon: ChartNoAxesCombined },
  { name: "GC Payroll", id: "payroll", Icon: ContactRound },
  { name: "Gestion PR", id: "atelier", Icon: Cog },
];

/* Works out the wires from where the tiles really are. */
function wires(map: HTMLDivElement) {
  const box = (node: HTMLElement) => {
    let x = 0;
    let y = 0;
    for (let at = node; at && at !== map; at = at.offsetParent as HTMLElement) {
      x += at.offsetLeft;
      y += at.offsetTop;
    }
    return { x, y };
  };
  const hub = map.querySelector<HTMLElement>(".dh-hub-logo")!;
  const s = hub.offsetWidth;
  const mid = box(hub).x + s / 2;
  const top = box(hub).y + s / 2;
  const n = (value: number) => value.toFixed(1);
  const path = (a: number[], b: number[], c: number[], d: number[]) => "M" + n(a[0]) + " " + n(a[1]) + "C" + n(b[0]) + " " + n(b[1]) + " " + n(c[0]) + " " + n(c[1]) + " " + n(d[0]) + " " + n(d[1]);
  return [...map.querySelectorAll<HTMLElement>(".dh-hub-tile")].map((tile, i) => {
    const column = i % 3;
    const side = column === 0 ? -1 : 1;
    const x = box(tile).x + s / 2;
    const y = box(tile).y + s * 0.03;
    /* The outer two of the first row: one wide sweep out from the hub's shoulder. */
    if (i < 3 && column !== 1) {
      const from = [mid + side * s * 0.48, top - s * 0.22];
      return path(from, [mid + side * s * 1.25, top + s * 0.12], [x - side * s * 0.02, y - s * 0.95], [x - side * s * 0.08, y]);
    }
    /* The middle of the first row: a loop out to the left and back. */
    if (i < 3) {
      const from = [mid - s * 0.47, top - s * 0.05];
      return path(from, [mid - s * 1.02, top + s * 0.62], [mid - s * 0.86, top + s * 1.22], [x - s * 0.38, y]);
    }
    /* The outer two of the second row: almost straight, down through the gaps between columns. */
    if (column !== 1) {
      const from = [mid + side * s * 0.46, top + s * 0.4];
      const to = [x - side * s * 0.42, y + s * 0.03];
      const drop = to[1] - from[1];
      return path(from, [from[0] + side * s * 0.1, from[1] + drop * 0.34], [to[0] - side * s * 0.14, to[1] - drop * 0.3], to);
    }
    /* The middle of the second row: a big arc round the right of the tile above it. */
    const from = [mid + s * 0.49, top + s * 0.06];
    const to = [x + s * 0.5, y + s * 0.1];
    return path(from, [mid + s * 1.55, top + s * 1.25], [mid + s * 1.6, to[1] - s * 0.95], to);
  });
}

export function AppHub({highlight=""}:{highlight?:string}) {
  const apps = defaults;
  const map = useRef<HTMLDivElement>(null);
  const [paths, setPaths] = useState<string[]>([]);
  const [on, setOn] = useState(-1);
  useLayoutEffect(() => {
    const element = map.current;
    if (!element) return;
    const draw = () => setPaths(wires(element));
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(element);
    return () => observer.disconnect();
  }, [apps.length]);
  return (
    <div className="dh-hub">
      <div className="dh-hub-map" ref={map}>
        <svg className="dh-hub-wires" aria-hidden="true">
          {paths.map((d, i) => [
            <path key={"wire" + i} className="dh-hub-wire" pathLength="1" d={d} data-on={i === on || apps[i].id === highlight ? "" : undefined} />,
            <path key={"spark" + i} className="dh-hub-spark" pathLength="1" d={d} style={{ animationDelay: 1.2 + i * 0.55 + "s" }} />,
          ])}
        </svg>
        <div className="dh-hub-core">
          <span className="dh-hub-logo">
            <ClusterSymbol />
          </span>
          <strong>Global Cluster</strong>
        </div>
        <ul className="dh-hub-apps">
          {apps.map((app, i) => (
            <li key={app.name} onPointerEnter={() => setOn(i)} onPointerLeave={() => setOn(-1)}>
              <a className="dh-hub-tile" data-lit={app.id===highlight || undefined} href={`#${app.id}`} aria-label={`Découvrir ${app.name}`} onFocus={() => setOn(i)} onBlur={() => setOn(-1)}>
                <app.Icon strokeWidth={1.45} aria-hidden="true" />
              </a>
              <p>{app.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
