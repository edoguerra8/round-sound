import { ALL_ALBUMS, GENRES } from "../../data";

export default function Marquee() {
  const phrases = [
    "nothing is for sale",
    "choose, and listen",
    "dig deeper",
    `${GENRES.length} rooms · ${ALL_ALBUMS.length} records`,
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
