/**
 * The shop seal: a circular ink badge with the museum's motto running around
 * a spinning record. Original SVG, no assets.
 */
export default function MuseumBadge({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={`museum-badge ${className ?? ""}`} aria-hidden="true">
      <defs>
        <path id="badge-arc" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
      </defs>
      <circle cx="50" cy="50" r="49" fill="var(--fg)" />
      <g className="museum-badge__ring">
        <text fontSize="10.2" letterSpacing="1.6" fill="var(--bg)" fontFamily="var(--font-mono)" fontWeight="700">
          <textPath href="#badge-arc">DIGGERS&rsquo; MUSEUM ✦ NOTHING IS FOR SALE ✦</textPath>
        </text>
      </g>
      <circle cx="50" cy="50" r="24" fill="none" stroke="var(--bg)" strokeOpacity="0.35" strokeWidth="1" />
      <circle cx="50" cy="50" r="19" fill="none" stroke="var(--bg)" strokeOpacity="0.25" strokeWidth="1" />
      <circle cx="50" cy="50" r="14" fill="none" stroke="var(--bg)" strokeOpacity="0.2" strokeWidth="1" />
      <circle cx="50" cy="50" r="9" fill="var(--accent)" />
      <circle cx="50" cy="50" r="2.4" fill="var(--fg)" />
    </svg>
  );
}
