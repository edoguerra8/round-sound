import { useEffect, useState } from "react";
import type { GenreMap, SampleLink } from "../types";
import {
  cachedGenre,
  loadGenre,
  loadStacks,
  samplesFor,
  type CoverRef,
  type StackMap,
} from "../data";

/** Full room data, loaded on demand and cached. `missing` means the id resolves to nothing. */
export function useGenre(genreId?: string): { genre?: GenreMap; missing: boolean } {
  const [genre, setGenre] = useState<GenreMap | undefined>(() =>
    genreId ? cachedGenre(genreId) : undefined,
  );
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    if (!genreId) return;
    const cached = cachedGenre(genreId);
    setGenre(cached);
    setMissing(false);
    if (cached) return;
    let alive = true;
    loadGenre(genreId).then((g) => {
      if (!alive) return;
      if (g) setGenre(g);
      else setMissing(true);
    });
    return () => {
      alive = false;
    };
  }, [genreId]);

  return { genre, missing };
}

/** Crate items resolved from global ids ("genreId:albumId"), loading rooms as needed. */
export interface CrateItem {
  globalId: string;
  genreId: string;
  genreTitle: string;
  album: GenreMap["albums"][number];
}

export function useCrateItems(globalIds: string[]): CrateItem[] {
  const [items, setItems] = useState<CrateItem[]>([]);

  useEffect(() => {
    let alive = true;
    Promise.all(
      globalIds.map(async (gid) => {
        const [genreId, albumId] = gid.split(":");
        const genre = await loadGenre(genreId);
        const album = genre?.albums.find((a) => a.id === albumId);
        return genre && album
          ? { globalId: gid, genreId: genre.id, genreTitle: genre.title, album }
          : undefined;
      }),
    ).then((resolved) => {
      if (alive) setItems(resolved.filter((x): x is CrateItem => Boolean(x)));
    });
    return () => {
      alive = false;
    };
  }, [globalIds]);

  return items;
}

/** Curated sample links for one album (lazy chunk, cached). */
export function useSamples(globalId: string): SampleLink[] {
  const [samples, setSamples] = useState<SampleLink[]>([]);

  useEffect(() => {
    let alive = true;
    samplesFor(globalId).then((s) => alive && setSamples(s));
    return () => {
      alive = false;
    };
  }, [globalId]);

  return samples;
}

/** The 5-sleeve crate stacks for the lobby (single lazy chunk, cached). */
export function useStacks(): StackMap | undefined {
  const [stacks, setStacks] = useState<StackMap | undefined>();

  useEffect(() => {
    let alive = true;
    loadStacks().then((s) => alive && setStacks(s));
    return () => {
      alive = false;
    };
  }, []);

  return stacks;
}

export type { CoverRef };
