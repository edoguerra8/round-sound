import type { Album, SampleLink } from "../../types";
import { whoSampledAlbumSearchUrl } from "../../lib/whoSampled";

interface Props {
  album: Album;
  samples: SampleLink[];
}

/**
 * The sample genealogy panel. WhoSampled forbids embedding, so curated
 * entries link out directly and the gateway button opens the full tree.
 */
export default function SampleDNA({ album, samples }: Props) {
  return (
    <section className="sample-dna" aria-label="Sample DNA">
      <h3 className="sample-dna__title mono-label">Sample DNA</h3>
      {samples.length > 0 ? (
        <ul className="sample-dna__list">
          {samples.map((s, i) => (
            <li key={i} className="sample-dna__item">
              <span className="sample-dna__direction mono-label">
                {s.direction === "sampled_in" ? "sampled in" : "samples"}
              </span>
              <a
                href={s.whoSampledUrl ?? whoSampledAlbumSearchUrl(album)}
                target="_blank"
                rel="noopener noreferrer"
                className="sample-dna__link"
              >
                {s.direction === "sampled_in" ? (
                  <>
                    &ldquo;{s.trackTitle}&rdquo; → {s.byArtist}, &ldquo;{s.inTrack}&rdquo;
                  </>
                ) : (
                  <>
                    &ldquo;{s.trackTitle}&rdquo; ← {s.byArtist}, &ldquo;{s.inTrack}&rdquo;
                  </>
                )}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="sample-dna__empty">
          No curated sample lineage for this record yet — the tree may still run deep.
        </p>
      )}
      <a
        className="sample-dna__gateway"
        href={whoSampledAlbumSearchUrl(album)}
        target="_blank"
        rel="noopener noreferrer"
      >
        Trace the full genealogy on WhoSampled ↗
      </a>
    </section>
  );
}
