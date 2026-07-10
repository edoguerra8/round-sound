import { useState } from "react";
import type { Album } from "../../types";
import { artworkAt } from "../../lib/appleMusic";

interface Props {
  album: Album;
  size?: number; // requested artwork resolution
  className?: string;
}

/** Album artwork with a typographic sleeve fallback when no artwork resolved. */
export default function AlbumCover({ album, size = 600, className }: Props) {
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
      loading="lazy"
      draggable={false}
      onError={() => setFailed(true)}
    />
  );
}
