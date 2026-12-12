import Image from "next/image";
export function Bearing() {
  return (
    <figure
      className="bearing"
      role="img"
      aria-label="Vue éclatée d’un roulement à billes"
    >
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
    </figure>
  );
}
