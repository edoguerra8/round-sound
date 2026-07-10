import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { resolveGenreId, yearRange } from "../../data";
import { useGenre } from "../../hooks/useGenre";
import RoomShelf from "./RoomShelf";
import RoomCorridor from "./RoomCorridor";
import RoomFilters, { albumMatches, EMPTY_FILTERS, filtersActive, type Filters } from "./RoomFilters";
import ListeningBooth from "../album/ListeningBooth";
import "../../styles/room.css";

export default function Room() {
  const { genreId, albumId } = useParams();
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [showHistory, setShowHistory] = useState(false);
  const { genre, missing } = useGenre(genreId);

  // the panel is per-room: collapse it again when walking into another room
  useEffect(() => {
    setShowHistory(false);
  }, [genreId]);

  useEffect(() => {
    if (!genre) return;
    document.title = `${genre.title} — Diggers' Museum`;
    document.documentElement.style.setProperty("--vinyl-accent", genre.palette.accent);
    return () => {
      document.title = "Diggers' Museum — nothing is for sale";
      document.documentElement.style.removeProperty("--vinyl-accent");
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
        <Link to="/" className="header-btn">
          Back to the lobby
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

  return (
    <main
      className="page room"
      style={
        {
          "--room-accent": genre.palette.accent,
          "--room-bg": genre.palette.bg,
        } as React.CSSProperties
      }
    >
      <div className="room__wash" aria-hidden="true" />

      <header className="room__header">
        <div className="room__heading">
          <nav className="mono-label room__breadcrumb">
            <Link to="/">lobby</Link> / {genre.family.replace("-", " & ")} wing
          </nav>
          <h1 className="room__title">{genre.title}</h1>
          <p className="mono-label room__meta">
            {genre.albums.length} records · {from}–{to}
            {genre.tier && <span className="room__tier"> · tier {genre.tier}</span>}
          </p>
          <p className="wall-text room__intro">{genre.intro}</p>
          {genre.history && (
            <>
              <button
                className="mono-label room__read-more"
                onClick={() => setShowHistory((v) => !v)}
                aria-expanded={showHistory}
              >
                {showHistory ? "− read less" : "+ read more"}
              </button>
              {showHistory && (
                <div className="wall-text room__history">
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
        </div>
        <RoomFilters genre={genre} filters={filters} onChange={setFilters} />
      </header>

      <RoomShelf genre={genre} matches={(a) => albumMatches(filters, a)} filtersActive={filtersActive(filters)} />

      <RoomCorridor genreId={genre.id} family={genre.family} />

      <AnimatePresence>
        {album && <ListeningBooth key={album.id} genre={genre} album={album} />}
      </AnimatePresence>
    </main>
  );
}
