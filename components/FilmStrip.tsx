"use client";

import { projects } from "@/data/projects";
import { useAssets } from "@/lib/useAssets";
import { CoverArt } from "./Work";

// A looping film strip of the reels. Decorative, so hidden from assistive tech.
// Frames are poster stills, so the strip never loads or decodes video. Each set repeats the
// projects three times so it is always wider than the screen and the loop has no gap.
export default function FilmStrip() {
  const { covers } = useAssets();
  const frames = [...projects, ...projects, ...projects];

  return (
    <div className="strip" aria-hidden="true">
      <div className="strip-track">
        {[0, 1].map((copy) => (
          <div className="strip-set" key={copy}>
            {frames.map((p, i) => (
              <figure className="frame" key={`${copy}-${i}`}>
                <div className="frame-img">
                  <CoverArt project={p} cover={covers[p.slug]} still />
                </div>
                <figcaption>{p.title}</figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
