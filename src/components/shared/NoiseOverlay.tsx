/** Film grain from a pre-baked 96px tile — the old full-screen SVG
 * feTurbulence filter was the main scroll-jank culprit on WebKit. */
export default function NoiseOverlay() {
  return <div className="noise-overlay" aria-hidden="true" />;
}
