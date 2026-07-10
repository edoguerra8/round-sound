import { useEffect, useRef } from "react";

/**
 * A record resting at the edge of the page that turns as you scroll — the
 * museum's quiet companion. Pure transform on scroll (rAF-throttled), its
 * label picks up the current room's accent via --vinyl-accent. Hidden on
 * narrow viewports and for reduced-motion visitors (see CSS).
 */
export default function VinylCompanion() {
  const disc = useRef<SVGGElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const spin = () => {
      raf = 0;
      disc.current?.setAttribute("transform", `rotate(${(window.scrollY * 0.12) % 360} 100 100)`);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(spin);
    };
    spin();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="vinyl-companion" aria-hidden="true">
      <svg viewBox="0 0 200 200">
        <g ref={disc}>
          <circle cx="100" cy="100" r="98" fill="var(--fg)" />
          {[90, 82, 74, 66, 58, 50].map((r) => (
            <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="var(--bg)" strokeOpacity="0.16" strokeWidth="1.1" />
          ))}
          <circle cx="100" cy="100" r="34" fill="var(--vinyl-accent, var(--gold))" className="vinyl-companion__label" />
          <text fontSize="8.5" letterSpacing="1.4" fill="var(--fg)" fontFamily="var(--font-mono)" fontWeight="700" opacity="0.85">
            <textPath href="#vinyl-label-arc">DIGGERS&rsquo; MUSEUM · PAID IN CURIOSITY ·</textPath>
          </text>
          <defs>
            <path id="vinyl-label-arc" d="M100,100 m-26,0 a26,26 0 1,1 52,0 a26,26 0 1,1 -52,0" />
          </defs>
          <circle cx="100" cy="100" r="4" fill="var(--bg)" />
        </g>
      </svg>
    </div>
  );
}
