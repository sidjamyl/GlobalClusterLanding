// A deterministic skyline. One compound path per hillside layer keeps the
// buildings, windows and rooftops cheap to paint as the harbour is revealed.
function harbour() {
  let seed = 51;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const rows = Array.from({ length: 7 }, () => {
    return { facades: "", windows: "" };
  });
  rows.forEach((row, i) => {
    let x = -15;
    while (x < 1030) {
      const w = Math.round(10 + random() * 28),
        h = Math.round(13 + random() * 31);
      const peak =
        130 * Math.exp(-(((x - 823) / 203) ** 2)) +
        48 * Math.exp(-(((x - 360) / 195) ** 2));
      const y = Math.round(
        213 - peak * (1 - i / 7) - h + i * 4 + random() * 15,
      );
      row.facades +=
        "M" +
        x +
        " " +
        y +
        "h2v-3h" +
        Math.round(w * 0.33) +
        "V" +
        y +
        "H" +
        (x + w) +
        "v" +
        h +
        "h-" +
        w +
        "ZM" +
        x +
        " " +
        (y + 3) +
        "h" +
        w;
      for (let a = 3; a < w - 2; a += 6)
        for (let b = 6; b < h - 1; b += 7)
          if (random() > 0.16)
            row.windows += "M" + (x + a) + " " + (y + b) + "v3";
      x += w + 1;
    }
  });
  let water = "",
    arches = "";
  for (let j = 0; j < 175; j++)
    water +=
      "M" +
      Math.round(random() * 1010) +
      " " +
      Math.round(252 + random() * 60) +
      "h" +
      Math.round(4 + random() * 37);
  for (let x = 424; x < 1050; x += 16)
    arches += "M" + x + " 250v-9a6 6 0 0 1 12 0v9Z";
  return { rows, water, arches };
}
const { rows, water, arches } = harbour();
export function Algiers() {
  return (
    <div className="city" aria-hidden="true">
      <svg
        viewBox="0 0 1000 319"
        fill="none"
        stroke="currentColor"
        strokeWidth=".92"
      >
        <g className="sky">
          <circle cx="832" cy="111" r="95" fill="currentColor" stroke="none" />
          <path
            d="M672 88Q683 84 688 91Q695 80 705 84M637 68Q649 67 653 73Q659 65 669 67M907 18q10 -4 16 4q6 -10 17 -8"
            strokeWidth="2"
          />
        </g>
        <g className="town" fill="var(--paper)">
          {rows.map((row, i) => (
            <g className="hillside" key={i} opacity={0.48 + i * 0.085}>
              <path d={row.facades} />
              <path d={row.windows} strokeWidth="1.85" />
            </g>
          ))}
          <path d="M0 243h415v-14h600v26H0Z" />
          <path d="M0 247h440L540 224h482M415 232h585" />
          <path d={arches} fill="currentColor" />
          <g transform="translate(825 25)" strokeWidth="1.45">
            <path d="M-78 177Q-17 127 -10 14L0 0Q-3 124 48 176H20Q0 154 -12 130Q-31 160 -51 177Z" />
            <path d="M-70 176Q-14 123 -5 16M-60 176Q-19 136 -8 91M-9 12L4 0Q22 129 1 157L-12 130Q-2 86 -9 12Z" />
            <path d="M-7 12L4 0Q0 109 80 177H54Q5 134 0 64M-48 178H74L86 185H-66Z" />
            <path d="M-62 180H76M-44 172H47M-11 60h22M-12 65h24" />
          </g>
          <path d="M0 255h1000" strokeWidth="2" />
          <path d={water} opacity=".53" />
        </g>
        <g className="ships" fill="var(--paper)">
          {[22, 92, 204, 322, 414].map((x, i) => (
            <g
              key={x}
              transform={"translate(" + x + " " + (267 + (i % 3) * 7) + ")"}
            >
              <path d="M0 0h38l-8 5H6zM17 -1v-37l-13 34H17M20-32l10 28H20z" />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
