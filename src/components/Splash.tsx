import { BAR, LEGS } from "./Logo";

/**
 * The opening: the A is drawn, its crossbar arrives like an arrow, then slanted strips part to show the page.
 * It is plain markup and CSS, started by the boot script, so it does not wait for React.
 */
export function Splash() {
  return (
    <div id="splash" className="splash">
      <div className="splash-strips splash-strips-back" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}</div>
      <div className="splash-strips" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}</div>
      <div className="splash-logo" role="img" aria-label="Archer Incorporated">
        <svg viewBox="20 16 260 224" aria-hidden="true">
          <path className="splash-legs" d={LEGS} />
          <path className="splash-trail" d="M126 184 L112 216 L-1100 772 Z" />
          <g className="splash-arrow"><path d={BAR} /></g>
        </svg>
        <div className="splash-words" aria-hidden="true">
          <span className="splash-name">{[..."ARCHER"].map((c, i) => <span key={i} style={{ "--i": i } as React.CSSProperties}>{c}</span>)}</span>
          <span className="splash-inc">INCORPORATED</span>
        </div>
      </div>
      <button type="button" className="splash-skip">Skip</button>
    </div>
  );
}
