import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { FAMILIES, resolveGenreId, yearRange } from "../../data";
import { useGenre } from "../../hooks/useGenre";
import RoomShelf from "./RoomShelf";
import RoomCorridor from "./RoomCorridor";
import ListeningBooth from "../album/ListeningBooth";
import "../../styles/room.css";

export default function Room() {
  const { genreId, albumId } = useParams();
  const [showHistory, setShowHistory] = useState(false);
  const { genre, missing } = useGenre(genreId);

  // the panel is per-room: collapse it again when walking into another room
  useEffect(() => {
    setShowHistory(false);
  }, [genreId]);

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
        <div className="room-skeleton">
          <div className="room-skeleton__title" />
          <div className="room-skeleton__meta" />
          <div className="room-skeleton__grid">
            {Array.from({ length: 12 }).map((_, i) => (
              <div className="room-skeleton__sleeve" key={i} />
            ))}
          </div>
        </div>
      </main>
    );
  }

  const [from, to] = yearRange(genre);
  const album = albumId ? genre.albums.find((a) => a.id === albumId) : undefined;
  const wing = FAMILIES.find((f) => f.id === genre.family);

  return (
    <main className="page room">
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
        {genre.history && (
          <>
            <button
              className="mono-label room__read-more"
              onClick={() => setShowHistory((v) => !v)}
              aria-expanded={showHistory}
            >
              {showHistory ? "− read less" : "+ read the wall text"}
            </button>
            {showHistory && (
              <div className="room__history">
                {genre.history.split("\n\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            )}
          </>
        )}
        {genre.albums.some((a) => a.path) && (
          <p className="mono-label room__path-hint">
            the numbered sleeves mark a listening path — walk it in order
          </p>
        )}
      </header>

      <RoomShelf genre={genre} />

      <RoomCorridor genreId={genre.id} family={genre.family} />

      <AnimatePresence>
        {album && <ListeningBooth key={album.id} genre={genre} album={album} />}
      </AnimatePresence>
    </main>
  );
}
