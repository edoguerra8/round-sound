import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { resolveGenreId, wingOf, yearRange } from "../../data";
import { useGenre } from "../../hooks/useGenre";
import RoomShelf from "./RoomShelf";
import RoomCorridor from "./RoomCorridor";
import ListeningBooth from "../album/ListeningBooth";
import SpiralMark from "../shared/SpiralMark";
import "../../styles/room.css";

export default function Room() {
  const { genreId, albumId } = useParams();
  const { genre, missing } = useGenre(genreId);

  useEffect(() => {
    if (!genre) return;
    document.title = `${genre.title} — Round Sound`;
    return () => {
      document.title = "Round Sound — choose, and listen";
    };
  }, [genre]);

  // rooms merged or renamed during reorganization: settle on the canonical URL
  const canonicalId = genreId ? resolveGenreId(genreId) : genreId;
  if (genreId && canonicalId !== genreId) {
    return <Navigate to={albumId ? `/room/${canonicalId}/album/${albumId}` : `/room/${canonicalId}`} replace />;
  }

  if (missing) {
    return (
      <main className="page room room--missing">
        <p className="wall-text">This room doesn&rsquo;t exist (yet).</p>
        <Link to="/" className="mono-label room__missing-back">
          ← back to the lobby
        </Link>
      </main>
    );
  }

  if (!genre) {
    return (
      <main className="page room room--loading" aria-busy="true">
        <div className="room-loader" aria-hidden="true">
          <SpiralMark drawIn />
        </div>
        <p className="visually-hidden">Loading the room…</p>
      </main>
    );
  }

  const [from, to] = yearRange(genre);
  const album = albumId ? genre.albums.find((a) => a.id === albumId) : undefined;
  const wing = wingOf(genre.family);
  const historyParas = genre.history ? genre.history.split("\n\n") : [];

  return (
    <main
      className="page room"
      style={wing ? ({ "--accent": wing.color } as React.CSSProperties) : undefined}
    >
      <header className="room__header">
        <Link to="/" className="mono-label room__breadcrumb">
          ← lobby / {(wing?.label ?? genre.family).toLowerCase()} wing
        </Link>
        <h1 className="room__title" key={genre.id}>
          {genre.title}
          <svg
            className="room__squiggle"
            viewBox="0 0 300 16"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M4 10 C 40 4, 70 13, 105 8 S 175 4, 210 9 S 270 6, 296 9"
              pathLength={1}
            />
          </svg>
        </h1>
        <p className="room__meta">
          {genre.albums.length} records · {from}–{to}
        </p>
        <p className="wall-text room__intro">{genre.intro}</p>
        {genre.albums.some((a) => a.path) && (
          <p className="mono-label room__path-hint">
            the numbered sleeves mark a listening path — walk it in order
          </p>
        )}
      </header>

      <RoomShelf genre={genre} historyParas={historyParas} />

      <RoomCorridor genreId={genre.id} family={genre.family} />

      <AnimatePresence>
        {album && <ListeningBooth key={album.id} genre={genre} album={album} />}
      </AnimatePresence>
    </main>
  );
}
