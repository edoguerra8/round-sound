import { useState } from "react";
import type { CrateItem } from "../../hooks/useGenre";
import { buildDiscoverUrl } from "../../lib/appleMusic";

/** the receipt footer: checkout costs nothing but curiosity */
export default function Receipt({ items }: { items: CrateItem[] }) {
  const [copied, setCopied] = useState(false);

  async function copyLinks() {
    const text = items
      .map((ref) => `${ref.album.artist} — ${ref.album.title}\n${buildDiscoverUrl(ref.album)}`)
      .join("\n\n");
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <footer className="receipt" aria-label="Your crate receipt">
      <p className="receipt__total">
        <span>TOTAL</span>
        <span>0.00 — PAID IN CURIOSITY</span>
      </p>
      <button className="receipt__copy" onClick={copyLinks}>
        {copied ? "copied to clipboard ✓" : "copy all Apple Music links"}
      </button>
    </footer>
  );
}
