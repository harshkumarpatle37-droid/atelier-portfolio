"use client";

import { motion } from "framer-motion";
import { site } from "@/data/site";
import { useAssets } from "@/lib/useAssets";

// Intro reel in a phone frame next to what the editor does.
export default function Disciplines() {
  const { reels, full, posters } = useAssets();
  const first = reels[0];
  const name = first ? decodeURIComponent(first.split("/").pop() ?? "").replace(/\.[^.]+$/, "") : "";
  const src = full[name] ?? first;
  const poster = posters[name];

  return (
    <section className="section" id="about">
      <div className="wrap about">
        {src && (
          <div className="phone">
            <video
              src={src}
              poster={poster}
              controls
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Showreel"
            />
          </div>
        )}
        <div className="about-copy">
          <h2 className="h2">What I do</h2>
          <div className="disc-list">
            {site.disciplines.map((d) => (
              <motion.div key={d.title} className="disc" whileHover={{ x: 8 }} transition={{ type: "spring", stiffness: 300, damping: 24 }}>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
