import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ALL_ALBUMS, GENRES } from "../../data";
import AlbumCover from "./AlbumCover";
import "../../styles/omni.css";

interface Props {
  open: boolean;
  setOpen: (v: boolean) => void;
}

type Result =
  | { kind: "genre"; id: string; label: string; sub: string }
  | { kind: "album"; id: string; genreId: string; albumId: string; label: string; sub: string; ref: (typeof ALL_ALBUMS)[number] };

export default function SearchOmni({ open, setOpen }: Props) {
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!open);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setCursor(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const results = useMemo<Result[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const genres: Result[] = GENRES.filter((g) => g.title.toLowerCase().includes(q))
      .slice(0, 4)
      .map((g) => ({ kind: "genre", id: `g-${g.id}`, label: g.title, sub: `room · ${g.albums.length} records` }));
    const albums: Result[] = ALL_ALBUMS.filter((r) =>
      `${r.album.artist} ${r.album.title}`.toLowerCase().includes(q),
    )
      .slice(0, 9)
      .map((r) => ({
        kind: "album",
        id: r.globalId,
        genreId: r.genre.id,
        albumId: r.album.id,
        label: `${r.album.artist} — ${r.album.title}`,
        sub: `${r.album.year} · ${r.genre.title}`,
        ref: r,
      }));
    return [...genres, ...albums];
  }, [query]);

  function choose(r: Result) {
    setOpen(false);
    if (r.kind === "genre") navigate(`/room/${r.id.slice(2)}`);
    else navigate(`/room/${r.genreId}/album/${r.albumId}`);
  }

  function onInputKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => Math.min(c + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) => Math.max(c - 1, 0));
    } else if (e.key === "Enter" && results[cursor]) {
      choose(results[cursor]);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="omni"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            className="omni__panel"
            initial={{ y: -14, scale: 0.98 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: -14, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label="Search the museum"
          >
            <input
              ref={inputRef}
              className="omni__input"
              placeholder={`Search ${ALL_ALBUMS.length} records and ${GENRES.length} rooms…`}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setCursor(0);
              }}
              onKeyDown={onInputKey}
            />
            {results.length > 0 && (
              <ul className="omni__results" role="listbox">
                {results.map((r, i) => (
                  <li key={r.id}>
                    <button
                      className={i === cursor ? "omni__result omni__result--active" : "omni__result"}
                      onMouseEnter={() => setCursor(i)}
                      onClick={() => choose(r)}
                      role="option"
                      aria-selected={i === cursor}
                    >
                      {r.kind === "album" ? (
                        <span className="omni__thumb">
                          <AlbumCover album={r.ref.album} size={100} />
                        </span>
                      ) : (
                        <span className="omni__thumb omni__thumb--room">◈</span>
                      )}
                      <span className="omni__text">
                        <span className="omni__label">{r.label}</span>
                        <span className="omni__sub mono-label">{r.sub}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {query.trim() !== "" && results.length === 0 && (
              <p className="omni__empty mono-label">nothing in the stacks — try another spelling</p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
