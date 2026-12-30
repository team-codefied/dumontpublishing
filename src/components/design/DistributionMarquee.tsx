import { css } from "@/lib/css";

/** Retailers the books are distributed through, set in each retailer's own colours. */
const RETAILERS = [
  { name: "Amazon", color: "#c26a00", weight: 700 },
  { name: "IngramSpark", color: "#d6002f", weight: 700 },
  { name: "Barnes & Noble", color: "#00563f", weight: 700 },
  { name: "Apple Books", color: "#e0364a", weight: 700 },
  { name: "Kobo", color: "#bf0000", weight: 700 },
  { name: "Audible", color: "#e08a00", weight: 700 },
] as const;

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="dm-row" aria-hidden={hidden || undefined}>
      {RETAILERS.map((r) => (
        <li
          key={r.name}
          className="dm-item"
          style={css(
            `color: ${r.color}; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: ${r.weight}; font-size: 27px; letter-spacing: 0.3px`,
          )}
        >
          <span className="dm-dot" style={{ background: r.color }} aria-hidden="true" />
          {r.name}
        </li>
      ))}
    </ul>
  );
}

/** "Distributed through" strip: the retailers scroll slowly, pause on hover, and stand still for reduced motion. */
export function DistributionMarquee() {
  return (
    <div className="dm" style={css("background: #fffdf8; border-bottom: 1px solid #d8cfbc")}>
      <div className="dm-inner">
        <span
          className="dm-label"
          style={css("font-size: 13px; letter-spacing: 2.3px; text-transform: uppercase; color: #7a2430")}
        >
          Distributed through
        </span>
        <div className="dm-viewport">
          <div className="dm-track">
            <Row />
            <Row hidden />
          </div>
        </div>
      </div>
    </div>
  );
}
