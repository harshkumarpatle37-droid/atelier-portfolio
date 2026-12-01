"use client";

import dynamic from "next/dynamic";

// Three.js needs the browser, so the scene loads on the client only.
const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => <div className="scene scene-fallback" aria-hidden="true" />,
});

export default function SceneLoader() {
  return <Scene />;
}
