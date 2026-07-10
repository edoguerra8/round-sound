import { useSyncExternalStore } from "react";

/** the personal crate — a wishlist where checkout costs nothing but curiosity */

const STORAGE_KEY = "round-sound:crate";

type Listener = () => void;
const listeners = new Set<Listener>();
let crate: string[] = load();

function load(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(crate));
  listeners.forEach((l) => l());
}

export function addToCrate(albumId: string) {
  if (!crate.includes(albumId)) {
    crate = [...crate, albumId];
    persist();
  }
}

export function removeFromCrate(albumId: string) {
  crate = crate.filter((id) => id !== albumId);
  persist();
}

export function toggleCrate(albumId: string) {
  if (crate.includes(albumId)) {
    removeFromCrate(albumId);
  } else {
    addToCrate(albumId);
  }
}

export function useCrate(): string[] {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => crate,
  );
}
