import { Link } from "react-router-dom";
import type { Album, GenreMap } from "../../types";
import { globalAlbumId } from "../../data";
import { useCrate } from "../../lib/crate";
import AlbumCover from "../shared/AlbumCover";

interface Props {
  genre: GenreMap;
  matches: (album: Album) => boolean;
  filtersActive: boolean;
}

export default function RoomShelf({ genre, matches, filtersActive }: Props) {
  const crate = useCrate();
  const albums = [...genre.albums].sort((a, b) => a.year - b.year);

  return (
    <div className="room-shelf">
      <div className="room-shelf__grid">
        {albums.map((album) => {
          const dimmed = filtersActive && !matches(album);
          return (
            <Link
              key={album.id}
              to={`/room/${genre.id}/album/${album.id}`}
              className={["shelf-item", album.startHere ? "shelf-item--start" : "", dimmed ? "shelf-item--dimmed" : ""].join(" ")}
              aria-label={`${album.title} by ${album.artist}, ${album.year}`}
            >
              {album.startHere && <span className="shelf-item__start-tag mono-label">start here</span>}
              {album.path && album.path > 1 && (
                <span className="shelf-item__path mono-label" title={`Listening path — step ${album.path}`}>
                  {album.path}
                </span>
              )}
              <span className="shelf-item__sleeve">
                <AlbumCover album={album} size={300} />
                {crate.includes(globalAlbumId(genre.id, album.id)) && (
                  <span className="shelf-item__crate-dot" title="In your crate" />
                )}
              </span>
              <span className="shelf-item__caption">
                <span className="shelf-item__artist">{album.artist}</span>
                <span className="shelf-item__title">
                  {album.title} <span className="shelf-item__year">({album.year})</span>
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
