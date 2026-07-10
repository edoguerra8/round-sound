import type { GenreMap } from "../../types";

export interface Filters {
  query: string;
  decade: string; // "all" | "1950" | "1960" | …
  country: string; // "all" | iso code
}

export const EMPTY_FILTERS: Filters = { query: "", decade: "all", country: "all" };

export function filtersActive(f: Filters): boolean {
  return f.query.trim() !== "" || f.decade !== "all" || f.country !== "all";
}

export function albumMatches(f: Filters, album: { artist: string; title: string; year: number; country?: string }): boolean {
  const q = f.query.trim().toLowerCase();
  if (q && !`${album.artist} ${album.title}`.toLowerCase().includes(q)) return false;
  if (f.decade !== "all" && Math.floor(album.year / 10) * 10 !== Number(f.decade)) return false;
  if (f.country !== "all" && album.country !== f.country) return false;
  return true;
}

interface Props {
  genre: GenreMap;
  filters: Filters;
  onChange: (f: Filters) => void;
}

export default function RoomFilters({ genre, filters, onChange }: Props) {
  const decades = [...new Set(genre.albums.map((a) => Math.floor(a.year / 10) * 10))].sort();
  const countries = [...new Set(genre.albums.map((a) => a.country).filter(Boolean))].sort() as string[];

  return (
    <div className="room-filters" role="group" aria-label="Filter the room">
      <input
        className="room-filters__search"
        type="search"
        placeholder="Search this room…"
        value={filters.query}
        onChange={(e) => onChange({ ...filters, query: e.target.value })}
      />
      <select
        className="room-filters__select"
        value={filters.decade}
        onChange={(e) => onChange({ ...filters, decade: e.target.value })}
        aria-label="Filter by decade"
      >
        <option value="all">All decades</option>
        {decades.map((d) => (
          <option key={d} value={d}>
            {d}s
          </option>
        ))}
      </select>
      {countries.length > 1 && (
        <select
          className="room-filters__select"
          value={filters.country}
          onChange={(e) => onChange({ ...filters, country: e.target.value })}
          aria-label="Filter by country"
        >
          <option value="all">All countries</option>
          {countries.map((c) => (
            <option key={c} value={c}>
              {c.toUpperCase()}
            </option>
          ))}
        </select>
      )}
      {filtersActive(filters) && (
        <button className="room-filters__clear mono-label" onClick={() => onChange(EMPTY_FILTERS)}>
          lights up ✕
        </button>
      )}
    </div>
  );
}
