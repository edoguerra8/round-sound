import { useEffect, useRef } from "react";
import { GENRE_SUMMARIES, TOTAL_RECORDS } from "../../data";

export default function Marquee() {
  const ref = useRef<HTMLDivElement>(null);

  // the strip only animates while on screen
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      el.classList.toggle("marquee--paused", !entry.isIntersecting);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const phrases = [
    "nothing is for sale",
    "choose, and listen",
    "dig deeper",
    `${GENRE_SUMMARIES.length} rooms · ${TOTAL_RECORDS} records`,
  ];
  const strip = phrases.map((p) => `${p}  ✦  `).join("");
  return (
    <div className="marquee" aria-hidden="true" ref={ref}>
      <div className="marquee__track">
        <span>{strip}</span>
        <span>{strip}</span>
      </div>
    </div>
  );
}
