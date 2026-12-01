import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { projects } from "@/data/projects";

export const dynamic = "force-dynamic";

const VIDEO = /\.(mp4|webm|mov)$/i;
const IMAGE = /\.(jpe?g|png|webp|avif)$/i;

type Cover = { src: string; type: "image" | "video"; poster?: string; full?: string };

// Reads the local public/assets folder.
//   assets/<name>.mp4          non-slug videos play in the hero (reel-01.mp4, reel-02.mp4 ...);
//                              slug-named files are the short hover loop of a project card.
//   assets/full/<name>.mp4     the full version with sound (case-study player, showreel).
//   assets/posters/<name>.jpg  still frames used for cards, the film strip and as video posters.
export async function GET() {
  const root = path.join(process.cwd(), "public", "assets");
  const slugs = new Set(projects.map((p) => p.slug));

  const list = (sub: string): string[] => {
    try {
      return fs.readdirSync(path.join(root, sub)).sort();
    } catch {
      return [];
    }
  };
  const url = (sub: string, file: string) =>
    `/assets/${sub ? `${sub}/` : ""}${encodeURIComponent(file)}`;
  const base = (file: string) => file.replace(/\.[^.]+$/, "");

  const reels: string[] = [];
  const posters: Record<string, string> = {};
  const full: Record<string, string> = {};
  const covers: Record<string, Cover> = {};

  for (const file of list("posters")) {
    if (IMAGE.test(file)) posters[base(file)] = url("posters", file);
  }
  for (const file of list("full")) {
    if (VIDEO.test(file)) full[base(file)] = url("full", file);
  }

  for (const file of list("")) {
    const name = base(file);
    if (slugs.has(name)) {
      if (VIDEO.test(file)) covers[name] = { src: url("", file), type: "video" };
      else if (IMAGE.test(file) && !covers[name]) covers[name] = { src: url("", file), type: "image" };
    } else if (VIDEO.test(file)) {
      reels.push(url("", file));
    }
  }

  // A project may ship only a poster and/or only a full video.
  for (const slug of slugs) {
    if (!covers[slug] && full[slug]) covers[slug] = { src: full[slug], type: "video" };
    else if (!covers[slug] && posters[slug]) covers[slug] = { src: posters[slug], type: "image" };
    if (covers[slug]) {
      if (posters[slug]) covers[slug].poster = posters[slug];
      if (full[slug]) covers[slug].full = full[slug];
    }
  }

  return NextResponse.json({ reels, posters, full, covers });
}
