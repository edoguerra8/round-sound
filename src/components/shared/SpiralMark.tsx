/**
 * The Round Sound mark: a precise Archimedean spiral — a vinyl groove,
 * stroke only, no text. Generated once at module load.
 */

const TURNS = 3.25;
const STEPS = 240;
const CX = 50;
const CY = 50;
const R_MIN = 4;
const R_MAX = 43;

const SPIRAL_PATH = (() => {
  let d = "";
  for (let i = 0; i <= STEPS; i++) {
    const t = i / STEPS;
    const theta = t * TURNS * Math.PI * 2;
    const r = R_MIN + (R_MAX - R_MIN) * t;
    const x = CX + r * Math.cos(theta);
    const y = CY + r * Math.sin(theta);
    d += (i === 0 ? "M" : "L") + x.toFixed(2) + " " + y.toFixed(2);
  }
  return d;
})();

interface Props {
  /** plays the groove being cut: dashoffset 1 → 0 over 2.2s */
  drawIn?: boolean;
  className?: string;
}

export default function SpiralMark({ drawIn = false, className }: Props) {
  return (
    <svg
      viewBox="0 0 100 100"
      width="100%"
      height="100%"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d={SPIRAL_PATH}
        fill="none"
        stroke="var(--accent)"
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={drawIn ? 1 : undefined}
        className={drawIn ? "spiral-mark--draw" : undefined}
      />
    </svg>
  );
}
