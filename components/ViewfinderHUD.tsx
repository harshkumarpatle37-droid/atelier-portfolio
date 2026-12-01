"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

const FPS = 24;
const pad = (n: number) => String(n).padStart(2, "0");

// Running timecode, written straight to the DOM so it never re-renders React.
function Timecode({ reduced }: { reduced: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    let timer = 0;
    const write = () => {
      const frames = Math.floor(((performance.now() - start) / 1000) * FPS);
      const f = frames % FPS;
      const s = Math.floor(frames / FPS) % 60;
      const m = Math.floor(frames / FPS / 60) % 60;
      const h = Math.floor(frames / FPS / 3600);
      if (ref.current) ref.current.textContent = `${pad(h)}:${pad(m)}:${pad(s)}:${pad(f)}`;
    };
    if (reduced) {
      write();
      timer = window.setInterval(write, 1000);
    } else {
      const loop = () => {
        write();
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(timer);
    };
  }, [reduced]);
  return <span ref={ref} className="tc">00:00:00:00</span>;
}

const ticks = Array.from({ length: 48 }, (_, i) => i);

export default function ViewfinderHUD() {
  const reduced = usePrefersReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 140, damping: 18 });
  const sy = useSpring(y, { stiffness: 140, damping: 18 });
  const [fine, setFine] = useState(false);
  const [inside, setInside] = useState(false);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    setFine(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  // The reticle follows the cursor and locks on when it is over the camera.
  useEffect(() => {
    if (!fine) return;
    const move = (e: PointerEvent) => {
      const r = box.current?.getBoundingClientRect();
      if (!r) return;
      const px = e.clientX - r.left;
      const py = e.clientY - r.top;
      const over = py >= 0 && py <= r.height;
      setInside(over);
      if (!over) return;
      x.set(px);
      y.set(py);
      setLocked(px > r.width * 0.55 && py < r.height * 0.75);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [fine, x, y]);

  return (
    <div className="hud" ref={box} aria-hidden="true">
      {/* frame corners snap in like a viewfinder switching on */}
      {(["tl", "tr", "bl", "br"] as const).map((c, i) => (
        <motion.span
          key={c}
          className={`corner ${c}`}
          initial={{ opacity: 0, scale: 1.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 + i * 0.08, duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
        />
      ))}

      <div className="hud-rec">
        <motion.i
          className="rec-dot"
          animate={reduced ? undefined : { opacity: [1, 1, 0.15, 0.15, 1] }}
          transition={{ duration: 2, repeat: Infinity, times: [0, 0.5, 0.5, 0.99, 1], ease: "linear" }}
        />
        <span>Rec</span>
        <Timecode reduced={reduced} />
      </div>
      <div className="hud-settings">
        <span>{FPS} fps</span>
        <span>1/48</span>
        <span>f/2.8</span>
        <span>ISO 800</span>
      </div>

      {/* aperture ring sits behind the camera */}
      <div className="aperture">
        <motion.svg
          viewBox="-100 -100 200 200"
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        >
          <circle r="96" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.7" />
          <circle r="74" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.4" />
          {ticks.map((i) => (
            <line
              key={i}
              x1="0"
              y1={i % 6 === 0 ? -80 : -86}
              x2="0"
              y2="-94"
              stroke="currentColor"
              strokeWidth={i % 6 === 0 ? 1.4 : 0.7}
              transform={`rotate(${(i * 360) / ticks.length})`}
            />
          ))}
        </motion.svg>
        <motion.svg
          className="aperture-in"
          viewBox="-100 -100 200 200"
          animate={reduced ? undefined : { rotate: -360 }}
          transition={{ duration: 140, repeat: Infinity, ease: "linear" }}
        >
          {Array.from({ length: 8 }, (_, i) => (
            <path
              key={i}
              d="M0 -62 L18 -40 L0 -30 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.7"
              opacity="0.55"
              transform={`rotate(${i * 45})`}
            />
          ))}
        </motion.svg>
      </div>

      {/* autofocus reticle */}
      {fine && (
        <motion.div
          className={locked ? "reticle locked" : "reticle"}
          style={{ x: sx, y: sy, opacity: inside ? 1 : 0 }}
          animate={locked && !reduced ? { scale: [1.25, 1] } : { scale: locked ? 1 : 1.25 }}
          transition={{ duration: 0.35 }}
        >
          <i className="r tl" />
          <i className="r tr" />
          <i className="r bl" />
          <i className="r br" />
          <span className="reticle-label">{locked ? "Focus locked" : "Focusing"}</span>
        </motion.div>
      )}
    </div>
  );
}
