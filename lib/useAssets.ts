"use client";

import { useEffect, useState } from "react";

export type Cover = { src: string; type: "image" | "video"; poster?: string; full?: string };
export type Assets = {
  reels: string[];
  posters: Record<string, string>;
  full: Record<string, string>;
  covers: Record<string, Cover>;
};

const empty: Assets = { reels: [], posters: {}, full: {}, covers: {} };
let cache: Promise<Assets> | null = null;

function load(): Promise<Assets> {
  if (!cache) {
    cache = fetch("/api/showreels")
      .then((r) => (r.ok ? r.json() : empty))
      .then((a) => ({ ...empty, ...a }) as Assets)
      .catch(() => empty);
  }
  return cache;
}

// Reads the local public/assets folder through /api/showreels.
export function useAssets(): Assets {
  const [assets, setAssets] = useState<Assets>(empty);
  useEffect(() => {
    let alive = true;
    load().then((a) => alive && setAssets(a));
    return () => {
      alive = false;
    };
  }, []);
  return assets;
}
