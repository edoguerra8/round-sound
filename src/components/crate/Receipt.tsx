import { useState } from "react";
import type { AlbumRef } from "../../data";
import { buildDiscoverUrl } from "../../lib/appleMusic";

export default function Receipt({ items }: { items: AlbumRef[] }) {
  const [copied, setCopied] = useState(false);
  const today = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

  async function copyLinks() {
    const text = items
      .map((ref) => `${ref.album.artist} — ${ref.album.title}\n${buildDiscoverUrl(ref.album)}`)
      .join("\n\n");
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="receipt" role="figure" aria-label="Your crate receipt">
      <p className="receipt__row receipt__row--center">DIGGERS&rsquo; MUSEUM</p>
      <p className="receipt__row receipt__row--center">— nothing is for sale —</p>
      <p className="receipt__row">{today}</p>
      <p className="receipt__divider">--------------------------------</p>
      {items.map((ref) => (
        <p key={ref.globalId} className="receipt__row receipt__row--item">
          <span className="receipt__item-name">
            {ref.album.artist} · {ref.album.title}
          </span>
          <span>0.00</span>
        </p>
      ))}
      <p className="receipt__divider">--------------------------------</p>
      <p className="receipt__row receipt__row--total">
        <span>TOTAL ({items.length})</span>
        <span>0.00</span>
      </p>
      <p className="receipt__row receipt__row--center receipt__paid">✳ PAID IN CURIOSITY ✳</p>
      <button className="receipt__copy" onClick={copyLinks}>
        {copied ? "copied to clipboard ✓" : "copy all Apple Music links"}
      </button>
    </div>
  );
}
