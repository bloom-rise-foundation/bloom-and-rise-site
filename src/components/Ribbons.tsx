
/* Server-rendered, CSS-only decoration (no JavaScript). All motion is transform / opacity, see styles/sections.css. */

/** The symbol for men and boys, drawn as a stroke so it can take any colour. */
export function Mars({ size = 34 }: { size?: number }) {
  return (
    <svg className="mars" viewBox="0 0 40 40" width={size} height={size} aria-hidden fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="16" cy="24" r="9" />
      <path d="M23 17L35 5M26 5H35V14" />
    </svg>
  );
}

/** The symbol for women and girls, drawn as a stroke so it can take any colour. */
export function Venus({ size = 34 }: { size?: number }) {
  return (
    <svg className="venus" viewBox="0 0 40 40" width={size} height={size} aria-hidden fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
      <circle cx="20" cy="15" r="9" />
      <path d="M20 24v13M13.5 31h13" />
    </svg>
  );
}

function ribbonItems(items: string[], sep: "mars" | "venus") {
  const all = [...items, ...items, ...items, ...items];
  return all.map((t, i) => (
    <li key={i} className={i % 2 ? "it" : "bd"} aria-hidden={i >= items.length || undefined}>
      <span>{t}</span>
      {sep === "mars" ? <Mars size={30} /> : <Venus size={30} />}
    </li>
  ));
}

/** Two tilted ribbons of words sliding in opposite directions (they never pause), in a dark room. */
export function Band({ items, items2 }: { items: string[]; items2: string[] }) {
  return (
    <section className="band" aria-label={[...items, ...items2].join(", ")}>
      <div className="ribbons">
        <div className="ribbon rb1">
          <ul className="rb-track">{ribbonItems(items, "mars")}</ul>
        </div>
        <div className="ribbon rb2" aria-hidden>
          <ul className="rb-track">{ribbonItems(items2, "venus")}</ul>
        </div>
      </div>
    </section>
  );
}

/** A band of kente-style weave (horizontal threads, warp stripes, cream diamonds) in the brand colours, above the footer.
 *  One static SVG tile (public/kente-strip.svg) repeated and slid left by CSS: no JavaScript; still under reduced motion. */
export function PatternStrip() {
  return <div className="pat" aria-hidden />;
}
