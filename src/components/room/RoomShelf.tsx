import { Link } from "react-router-dom";
import type { Album, GenreMap } from "../../types";
import { globalAlbumId } from "../../data";
import { useCrate } from "../../lib/crate";
import AlbumCover from "../shared/AlbumCover";

interface Props {
  genre: GenreMap;
  /** wall-text paragraphs woven between the decades */
  historyParas: string[];
}

const decadeLabel = (d: number) => (d >= 2000 ? `the ${d}s` : `the '${String(d).slice(2)}s`);

/**
 * The shelf as a walk through time: sleeves grouped by decade, with the
 * room's history told in short wall-text passages between one decade and
 * the next. Scrolling the shelf is reading the story.
 */
export default function RoomShelf({ genre, historyParas }: Props) {
  const crate = useCrate();
  const albums = [...genre.albums].sort((a, b) => a.year - b.year);

  const decades: { decade: number; albums: Album[] }[] = [];
  for (const album of albums) {
    const decade = Math.floor(album.year / 10) * 10;
    const last = decades[decades.length - 1];
    if (last && last.decade === decade) last.albums.push(album);
    else decades.push({ decade, albums: [album] });
  }

  return (
    <div className="room-story">
      {decades.map((group, gi) => (
        <section key={group.decade} className="room-decade" aria-label={decadeLabel(group.decade)}>
          <h2 className="room-decade__header">
            <span className="room-decade__label hand-note">{decadeLabel(group.decade)}</span>
            <span className="pencil-line room-decade__rule" aria-hidden="true" />
            <span className="room-decade__count">{group.albums.length}</span>
          </h2>
          <div className="room-shelf">
            {group.albums.map((album) => (
              <Link
                key={album.id}
                to={`/room/${genre.id}/album/${album.id}`}
                className={album.startHere ? "shelf-item shelf-item--start" : "shelf-item"}
                aria-label={`${album.title} by ${album.artist}, ${album.year}`}
              >
                {album.startHere && (
                  <span className="shelf-item__start-note hand-note" aria-hidden="true">
                    start here ↓
                  </span>
                )}
                <span className="shelf-item__sleeve">
                  <AlbumCover album={album} size={300} />
                  {album.path && album.path > 1 && (
                    <span className="shelf-item__path" title={`Listening path — step ${album.path}`}>
                      {album.path}
                    </span>
                  )}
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
            ))}
          </div>
          {historyParas[gi] && gi < decades.length - 1 && (
            <p className="wall-text room-story__passage">{historyParas[gi]}</p>
          )}
        </section>
      ))}
      {historyParas.slice(Math.max(decades.length - 1, 0)).map((para, i) => (
        <p key={`tail-${i}`} className="wall-text room-story__passage room-story__passage--tail">
          {para}
        </p>
      ))}
    </div>
  );
}
