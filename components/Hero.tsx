"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { site } from "@/data/site";
import { useAssets } from "@/lib/useAssets";
import ViewfinderHUD from "./ViewfinderHUD";

// The reels are vertical (9:16), so in the hero they play as a soft, blurred colour backdrop.
// The sharp, full-size version sits in a phone frame in the About section.
// Words enter one after another once, on load. This is the page's single orchestrated moment.
const words = site.tagline.split(" ");

export default function Hero() {
  const { reels, posters } = useAssets();
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Reset when the reel list changes.
  useEffect(() => {
    setIndex(0);
    setReady(false);
  }, [reels.length]);

  const src = reels.length ? reels[index % reels.length] : null;
  const single = reels.length === 1;
  // poster still named after the reel file, e.g. posters/reel-01.jpg for reel-01.mp4
  const reelName = src ? decodeURIComponent(src.split("/").pop() ?? "").replace(/\.[^.]+$/, "") : "";
  const poster = posters[reelName];

  return (
    <section className="hero" id="top">
      {src && (
        <div className="hero-reel" aria-hidden="true">
          <motion.video
            key={src}
            ref={videoRef}
            src={src}
            poster={poster}
            autoPlay
            muted
            playsInline
            loop={single}
            preload="auto"
            onCanPlay={() => setReady(true)}
            onEnded={() => setIndex((i) => (i + 1) % reels.length)}
            onError={() => reels.length > 1 && setIndex((i) => (i + 1) % reels.length)}
            initial={{ opacity: 0 }}
            animate={{ opacity: ready ? 0.55 : 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
        </div>
      )}
      <div className="hero-shade" aria-hidden="true" />
      <ViewfinderHUD />

      <div className="wrap hero-inner">
        <h1 className="hero-title" aria-label={site.tagline}>
          {words.map((w, i) => (
            <motion.span
              key={i}
              className="hero-word"
              aria-hidden="true"
              initial={{ opacity: 0, y: 36, rotateX: -50 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: 0.25 + i * 0.12, duration: 1, ease: [0.2, 0.7, 0.2, 1] }}
            >
              {w}&nbsp;
            </motion.span>
          ))}
        </h1>

        <motion.p
          className="hero-intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
        >
          {site.intro}
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <a className="btn btn-solid" href="#work">
            See the work
          </a>
          <a className="btn btn-ghost" href="#contact">
            Start a project
          </a>
        </motion.div>
      </div>

      {reels.length > 1 && (
        <div className="reel-dots" role="group" aria-label="Showreel">
          {reels.map((_, i) => (
            <button
              key={i}
              className={i === index % reels.length ? "dot on" : "dot"}
              aria-label={`Play reel ${i + 1} of ${reels.length}`}
              aria-current={i === index % reels.length}
              onClick={() => {
                setReady(false);
                setIndex(i);
              }}
            />
          ))}
        </div>
      )}
    </section>
  );
}
