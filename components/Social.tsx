"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { socials } from "@/data/site";

export default function Social() {
  const [active, setActive] = useState<string | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 180, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 180, damping: 18 });

  const current = socials.find((s) => s.id === active);

  return (
    <div className="social">
      <h3 className="cs-h">Elsewhere</h3>
      <div className="social-grid">
        <ul className="social-list">
          {socials.map((s) => (
            <li key={s.id}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                onPointerEnter={() => setActive(s.id)}
                onFocus={() => setActive(s.id)}
                onBlur={() => setActive(null)}
                className={active === s.id ? "social-link on" : "social-link"}
              >
                <span className="social-name">{s.name}</span>
                <span className="social-handle">{s.handle}</span>
              </a>
            </li>
          ))}
        </ul>

        <div
          className="social-stage"
          style={{ perspective: 800 }}
          onPointerLeave={() => {
            setActive(null);
            mx.set(0);
            my.set(0);
          }}
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            mx.set((e.clientX - r.left) / r.width - 0.5);
            my.set((e.clientY - r.top) / r.height - 0.5);
          }}
        >
          <AnimatePresence mode="wait">
            {current ? (
              <motion.div
                key={current.id}
                className="preview"
                style={{
                  rotateX: rx,
                  rotateY: ry,
                  background: `linear-gradient(145deg, ${current.preview.from}, ${current.preview.to})`,
                }}
                initial={{ opacity: 0, y: 14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.28 }}
                aria-live="polite"
              >
                <span className="preview-src">{current.name}</span>
                <strong>{current.preview.title}</strong>
                <span>{current.preview.meta}</span>
              </motion.div>
            ) : (
              <motion.p
                key="hint"
                className="preview-hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                Hover or focus a link to preview it.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
