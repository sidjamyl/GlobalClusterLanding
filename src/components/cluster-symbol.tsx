import { useId } from "react";

// Coordinates of the junctions in the Global Cluster mark, in its original 200px artwork.
const nodes = [
  [61, 81, 10.5], [86, 55, 7.5], [52, 37, 7], [28, 67, 6],
  [44, 107, 4.5], [87, 99, 8], [127, 88, 10], [127, 46, 6],
  [101, 26, 5], [154, 61, 3.5], [174, 44, 5.5], [173, 89, 3.5], [149, 107, 5.5],
] as const;

// Depth orders branches that grow together from the same junction.
const edges = [
  [0, 3, 0], [0, 1, 0], [0, 4, 0], [0, 5, 0],
  [1, 2, 1], [1, 8, 1], [1, 6, 1], [5, 6, 1],
  [8, 7, 2], [6, 7, 2], [6, 12, 2], [7, 9, 3],
  [9, 10, 4], [9, 11, 4],
] as const;

export function ClusterSymbol() {
  const gradient = useId();
  return <svg viewBox="20 18 162 98" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id={gradient} x1="20" y1="90" x2="180" y2="34" gradientUnits="userSpaceOnUse">
        <stop stopColor="#ffba48" /><stop offset="1" stopColor="#ff643e" />
      </linearGradient>
    </defs>
    <g stroke={`url(#${gradient})`} strokeWidth="4.3" strokeLinecap="round">
      {edges.map(([a, b, depth]) => <path key={a + "-" + b} data-depth={depth}
        d={`M${nodes[a][0]} ${nodes[a][1]}L${nodes[b][0]} ${nodes[b][1]}`}/>)}
    </g>
    <g fill={`url(#${gradient})`}>
      {nodes.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r}
        data-depth={i === 0 ? -1 : edges.find(([, target]) => target === i)![2]} />)}
    </g>
  </svg>;
}
