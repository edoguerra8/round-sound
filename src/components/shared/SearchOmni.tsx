import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { GENRE_SUMMARIES, loadSearchIndex, TOTAL_RECORDS, type SearchIndex } from "../../data";
import "../../styles/omni.css";

interface Props {
  open: boolean;
  setOpen: (v: boolean) => void;
}

type Result = {
  kind: "genre" | "album";
  id: string;
  to: string;
  label: string;
  sub: string;
  initials: string;
};

const initialsOf = (title: string) =>
  title
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

export default function SearchOmni({ open, setOpen }: Props) {
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const [index, setIndex] = useState<SearchIndex | undefined>();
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
      loadSearchIndex().then(setIndex);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const results = useMemo<Result[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const genres: Result[] = GENRE_SUMMARIES.filter((g) => g.title.toLowerCase().includes(q))
      .slice(0, 4)
      .map((g) => ({
        kind: "genre",
        id: `g-${g.id}`,
        to: `/room/${g.id}`,
        label: g.title,
        sub: `room · ${g.albumCount} records`,
        initials: "◈",
      }));
    if (!index) return genres;
    const albums: Result[] = [];
    for (const [gi, albumId, artist, title, year] of index.albums) {
      if (albums.length >= 9) break;
      if (`${artist} ${title}`.toLowerCase().includes(q)) {
        const genre = index.genres[gi];
        albums.push({
          kind: "album",
          id: `${genre.id}:${albumId}`,
          to: `/room/${genre.id}/album/${albumId}`,
          label: `${artist} — ${title}`,
          sub: `${year} · ${genre.title}`,
          initials: initialsOf(title),
        });
      }
    }
    return [...genres, ...albums];
  }, [query, index]);

  function choose(r: Result) {
    setOpen(false);
    navigate(r.to);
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
              placeholder={`Search ${TOTAL_RECORDS} records and ${GENRE_SUMMARIES.length} rooms…`}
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
                      <span className={r.kind === "album" ? "omni__thumb" : "omni__thumb omni__thumb--room"}>
                        {r.initials}
                      </span>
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
