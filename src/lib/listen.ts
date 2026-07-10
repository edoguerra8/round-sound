import { useSyncExternalStore } from "react";
import type { Album } from "../types";

/**
 * Where do you listen? Asked once, in the booth, at the moment of intent;
 * remembered forever (well — in localStorage). "play" then always opens
 * the listener's own service.
 */

export type Player = "apple" | "spotify";

export const PLAYER_LABELS: Record<Player, string> = {
  apple: "apple music",
  spotify: "spotify",
};

const STORAGE_KEY = "round-sound:player";

type Listener = () => void;
const listeners = new Set<Listener>();
let player: Player | null = load();

function load(): Player | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === "apple" || v === "spotify" ? v : null;
  } catch {
    return null;
  }
}

export function setPlayer(p: Player) {
  player = p;
  try {
    localStorage.setItem(STORAGE_KEY, p);
  } catch {
    /* private mode: the choice just won't stick */
  }
  listeners.forEach((l) => l());
}

export function usePlayer(): Player | null {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => player,
  );
}

/**
 * A search deep-link on the chosen service — no API keys involved.
 * Apple prefers the exact album URL resolved at build time when we have it.
 */
export function listenUrl(album: Album, p: Player): string {
  const query = encodeURIComponent(`${album.artist} ${album.title}`);
  if (p === "spotify") return `https://open.spotify.com/search/${query}`;
  if (album.appleMusicUrl) return album.appleMusicUrl;
  return `https://music.apple.com/search?term=${query}`;
}
