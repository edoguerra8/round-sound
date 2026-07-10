import { GENRE_SUMMARIES, TOTAL_RECORDS } from "../../data";

export default function Marquee() {
  const phrases = [
    "nothing is for sale",
    "choose, and listen",
    "dig deeper",
    `${GENRE_SUMMARIES.length} rooms · ${TOTAL_RECORDS} records`,
  ];
  const strip = phrases.map((p) => `${p}  ✦  `).join("");
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        <span>{strip}</span>
        <span>{strip}</span>
      </div>
    </div>
  );
}
