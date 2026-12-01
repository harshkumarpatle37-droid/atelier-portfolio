"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";
import type { Cover } from "@/lib/useAssets";
import { CoverArt } from "./Work";

type Props = {
  project: Project;
  cover?: Cover;
  onClose: () => void;
  onNavigate: (dir: 1 | -1) => void;
};

// Full-length reel with sound controls. It starts muted (browsers block autoplay with sound).
function Player({ project, cover }: { project: Project; cover?: Cover }) {
  if (cover && (cover.type === "video" || cover.full)) {
    return (
      <video
        className="cover-media cs-video"
        src={cover.full ?? cover.src}
        poster={cover.poster ?? (cover.type === "image" ? cover.src : undefined)}
        controls
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={`${project.title}, full reel`}
      />
    );
  }
  return <CoverArt project={project} cover={cover} />;
}

export default function CaseStudy({ project, cover, onClose, onNavigate }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const handlers = useRef({ onClose, onNavigate });
  handlers.current = { onClose, onNavigate };

  // Lock page scroll, close on Escape, move focus into the dialog, and restore it on close.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handlers.current.onClose();
      if (e.key === "ArrowRight") handlers.current.onNavigate(1);
      if (e.key === "ArrowLeft") handlers.current.onNavigate(-1);
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>("button, a[href], [tabindex]:not([tabindex='-1'])");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, []);

  // Render at the top of the page so the nav can never sit on top of the dialog.
  return createPortal(
    <motion.div
      className="cs-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      <motion.div
        ref={panel}
        className="cs-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cs-title"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ type: "spring", stiffness: 240, damping: 30 }}
      >
        <button className="cs-close" onClick={onClose} aria-label="Close case study">
          Close
        </button>

        <motion.div className="cs-cover" layoutId={`cover-${project.slug}`}>
          <Player project={project} cover={cover} />
        </motion.div>

        <div className="cs-content">
          <header className="cs-head">
            <h2 id="cs-title">{project.title}</h2>
            <p className="cs-sum">{project.summary}</p>
            <dl className="cs-facts">
              <div>
                <dt>Client</dt>
                <dd>{project.client}</dd>
              </div>
              <div>
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>Length</dt>
                <dd>{project.runtime}, 9:16</dd>
              </div>
            </dl>
          </header>

          <section aria-labelledby="cs-process">
            <h3 id="cs-process" className="cs-h">
              In the edit
            </h3>
            <ol className="cs-steps">
              {project.highlights.map((s, i) => (
                <motion.li
                  key={s.title}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.09, duration: 0.5 }}
                >
                  <h4>{s.title}</h4>
                  <p>{s.body}</p>
                </motion.li>
              ))}
            </ol>
          </section>

          {project.tools && project.tools.length > 0 && (
            <section aria-labelledby="cs-tools">
              <h3 id="cs-tools" className="cs-h">
                Tool stack
              </h3>
              <ul className="cs-tools">
                {project.tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </section>
          )}

          {project.outcome && (
            <section aria-labelledby="cs-out">
              <h3 id="cs-out" className="cs-h">
                Outcome
              </h3>
              <p className="cs-outcome">{project.outcome}</p>
            </section>
          )}

          <footer className="cs-nav">
            <button className="btn btn-ghost" onClick={() => onNavigate(-1)}>
              Previous project
            </button>
            <button className="btn btn-ghost" onClick={() => onNavigate(1)}>
              Next project
            </button>
          </footer>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}
