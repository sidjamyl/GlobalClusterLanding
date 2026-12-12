// Each patch straddles the sections on either side of it in document flow.
export function PageGrain({ side = "right" }: { side?: "left" | "right" }) {
  return <div aria-hidden="true" className={"page-grain grain-" + side} />;
}
