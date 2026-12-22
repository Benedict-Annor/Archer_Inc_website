const LEGS = "M150 18 L278 238 L224 238 L150 110 L76 238 L22 238 Z";
const BAR = "M126 184 L252 126 L224 164 L112 216 Z";

const TONES = {
  light: { legs: "#101820", bar: "#00A86B", name: "#101820", inc: "#334155" },
  dark: { legs: "#F7FAFC", bar: "#00D084", name: "#F7FAFC", inc: "#D7E0E8" },
} as const;

/** The company mark, drawn from the paths in the brand pack. */
export function Mark({ size, tone }: { size: number; tone: keyof typeof TONES }) {
  return (
    <svg width={size} height={size} viewBox="0 0 300 300" aria-hidden="true" className="mark">
      <g transform="translate(18 22) scale(.88)">
        <path d={LEGS} fill={TONES[tone].legs} />
        <path d={BAR} fill={TONES[tone].bar} className="mark-bar" />
      </g>
    </svg>
  );
}

export function Lockup({ size = 52, tone }: { size?: number; tone: keyof typeof TONES }) {
  return (
    <span className="lockup">
      <Mark size={size} tone={tone} />
      <span className="lockup-words">
        <span className="lockup-name" style={{ color: TONES[tone].name }}>ARCHER</span>
        <span className="lockup-inc" style={{ color: TONES[tone].inc }}>INCORPORATED</span>
      </span>
    </span>
  );
}

export { LEGS, BAR };
