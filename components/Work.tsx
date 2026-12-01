"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { projects, type Category, type Project } from "@/data/projects";
import { useAssets, type Cover } from "@/lib/useAssets";
import CaseStudy from "./CaseStudy";

const filters: ("All" | Category)[] = ["All", "Real estate", "Brand", "Story"];
const filterLabel = (f: string) => (f === "All" ? "All work" : f);

// Project artwork. `still` forces the poster image (used where many covers are on screen at once,
// like the film strip). Otherwise a video cover shows its poster and plays only while `play` is true.
export function CoverArt({
  project,
  cover,
  play,
  still,
}: {
  project: Project;
  cover?: Cover;
  play?: boolean;
  still?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (play) v.play().catch(() => {});
    else v.pause();
  }, [play]);

  if (cover && (cover.type === "image" || (still && cover.poster))) {
    const src = cover.type === "image" ? cover.src : (cover.poster as string);
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="cover-media" src={src} alt="" loading="lazy" decoding="async" />;
  }
  if (cover?.type === "video") {
    return (
      <video
        ref={ref}
        className="cover-media"
        src={cover.src}
        poster={cover.poster}
        muted
        loop
        playsInline
        preload={cover.poster ? "none" : "metadata"}
      />
    );
  }
  return (
    <div
      className="cover-gradient"
      style={{
        background: `radial-gradient(120% 90% at 20% 15%, ${project.colors[0]}, transparent 60%), radial-gradient(100% 90% at 85% 90%, ${project.colors[1]}, #08090d 75%)`,
      }}
    />
  );
}

function Card({ project, cover, onOpen }: { project: Project; cover?: Cover; onOpen: () => void }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 200, damping: 20 });
  const [hover, setHover] = useState(false);

  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
      className="card-wrap"
      style={{ perspective: 900 }}
    >
      <motion.button
        type="button"
        className="card"
        onClick={onOpen}
        aria-label={`Open case study: ${project.title}`}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => {
          mx.set(0);
          my.set(0);
          setHover(false);
        }}
        whileTap={{ scale: 0.985 }}
      >
        <motion.div className="card-cover" layoutId={`cover-${project.slug}`}>
          <CoverArt project={project} cover={cover} play={hover} />
        </motion.div>
        <div className="card-body" style={{ transform: "translateZ(34px)" }}>
          <span className="card-meta">
            {project.category}, {project.runtime}
          </span>
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
        </div>
      </motion.button>
    </motion.li>
  );
}

export default function Work() {
  const { covers } = useAssets();
  const [filter, setFilter] = useState<"All" | Category>("All");
  const [open, setOpen] = useState<string | null>(null);

  const shown = projects.filter((p) => filter === "All" || p.category === filter);
  const active = projects.find((p) => p.slug === open) ?? null;

  return (
    <section className="section" id="work">
      <div className="wrap">
        <div className="work-head">
          <h2 className="h2">Selected work</h2>
          <div className="filters" role="group" aria-label="Filter projects">
            {filters.map((f) => (
              <button
                key={f}
                className={f === filter ? "filter on" : "filter"}
                aria-pressed={f === filter}
                onClick={() => setFilter(f)}
              >
                {filterLabel(f)}
                {f === filter && <motion.span layoutId="filter-ink" className="filter-ink" />}
              </button>
            ))}
          </div>
        </div>

        <LayoutGroup>
          <motion.ul layout className="grid">
            <AnimatePresence mode="popLayout">
              {shown.map((p) => (
                <Card key={p.slug} project={p} cover={covers[p.slug]} onOpen={() => setOpen(p.slug)} />
              ))}
            </AnimatePresence>
          </motion.ul>

          <AnimatePresence>
            {active && (
              <CaseStudy
                key={active.slug}
                project={active}
                cover={covers[active.slug]}
                onClose={() => setOpen(null)}
                onNavigate={(dir) => {
                  const i = projects.findIndex((p) => p.slug === active.slug);
                  setOpen(projects[(i + dir + projects.length) % projects.length].slug);
                }}
              />
            )}
          </AnimatePresence>
        </LayoutGroup>
      </div>
    </section>
  );
}
