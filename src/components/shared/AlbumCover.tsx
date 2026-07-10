import { useState } from "react";
import { artworkAt } from "../../lib/appleMusic";

interface Props {
  album: { artist: string; title: string; artworkUrl?: string };
  size?: number; // requested artwork resolution
  className?: string;
  /** eager for above-the-fold art (e.g. the booth sleeve) */
  priority?: boolean;
}

/** Album artwork with a typographic sleeve fallback when no artwork resolved. */
export default function AlbumCover({ album, size = 600, className, priority = false }: Props) {
  const [failed, setFailed] = useState(false);
  const src = artworkAt(album.artworkUrl, size);

  if (!src || failed) {
    const initials = album.title
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase();
    return (
      <div className={`album-cover album-cover--fallback ${className ?? ""}`} role="img" aria-label={`${album.title} by ${album.artist}`}>
        <span className="album-cover__initials">{initials}</span>
        <span className="album-cover__fallback-artist">{album.artist}</span>
      </div>
    );
  }

  return (
    <img
      className={`album-cover ${className ?? ""}`}
      src={src}
      alt={`${album.title} by ${album.artist}`}
      width={size}
      height={size}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
    />
  );
}
