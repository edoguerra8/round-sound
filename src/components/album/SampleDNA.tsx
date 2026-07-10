import type { Album } from "../../types";
import { whoSampledAlbumSearchUrl } from "../../lib/whoSampled";

/**
 * The doorway to the sample genealogy. WhoSampled forbids embedding,
 * so this is just a pastel pencil line and one quiet button that opens
 * the album's search over there.
 */
export default function SampleDNA({ album }: { album: Album }) {
  return (
    <section className="sample-dna" aria-label="Sample DNA">
      <span className="pencil-line sample-dna__rule" aria-hidden="true" />
      <a
        className="sample-dna__btn"
        href={whoSampledAlbumSearchUrl(album)}
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg
          className="sample-dna__icon"
          viewBox="0 0 24 24"
          aria-hidden="true"
          focusable="false"
        >
          <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <circle cx="10.5" cy="10.5" r="6.2" />
            <path d="M15.2 15.4 L20 20.2" />
          </g>
        </svg>
        whosampled
      </a>
    </section>
  );
}
