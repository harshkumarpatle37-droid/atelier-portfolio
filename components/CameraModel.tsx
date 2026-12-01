"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { pointer } from "@/lib/pointer";

const URL = "/models/camera.glb";

// The hero's main object: your camera model. It idles in a slow turn, follows the
// pointer, turns with scroll, and shrinks away as the hero leaves the screen.
export default function CameraModel({ reduced }: { reduced: boolean }) {
  const outer = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const appear = useRef(0);
  const { scene } = useGLTF(URL);
  const viewport = useThree((s) => s.viewport);
  const narrow = viewport.width < 6;
  const target = narrow ? 1.55 : 2.7;

  // Normalise the model: size it by the camera body only (the strap trails off),
  // centre it, and scale the body's longest side to 1 unit.
  const { model, norm, offset } = useMemo(() => {
    const m = scene.clone(true);
    m.updateWorldMatrix(true, true);
    const body = m.getObjectByName("Camera_01") ?? m;
    const box = new THREE.Box3().setFromObject(body);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    return { model: m, norm: 1 / Math.max(size.x, size.y, size.z), offset: center.negate() };
  }, [scene]);

  useFrame((state) => {
    const t = reduced ? 0 : state.clock.elapsedTime;
    const scroll = window.scrollY / Math.max(1, window.innerHeight);
    appear.current = THREE.MathUtils.lerp(appear.current, 1, 0.035);
    const fade = THREE.MathUtils.clamp(1 - (scroll - 0.5) / 0.7, 0, 1);

    if (outer.current) {
      outer.current.visible = fade > 0.01;
      outer.current.scale.setScalar(Math.max(0.0001, appear.current * fade));
      outer.current.position.set(
        narrow ? 0.15 : viewport.width * 0.285,
        (narrow ? 0.95 : 0.25) + Math.sin(t * 0.7) * 0.08 + scroll * 1.6,
        0
      );
    }
    if (spin.current) {
      const ty = -0.65 + Math.sin(t * 0.4) * 0.25 + pointer.x * 0.55 + scroll * 1.4;
      const tx = 0.12 - pointer.y * 0.3;
      spin.current.rotation.y = THREE.MathUtils.lerp(spin.current.rotation.y, ty, 0.05);
      spin.current.rotation.x = THREE.MathUtils.lerp(spin.current.rotation.x, tx, 0.05);
    }
  });

  return (
    <group ref={outer} scale={0.0001}>
      <group ref={spin}>
        <group scale={norm * target}>
          <primitive object={model} position={offset} />
        </group>
      </group>
    </group>
  );
}

useGLTF.preload(URL);
