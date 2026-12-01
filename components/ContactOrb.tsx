"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

export type OrbState = "idle" | "typing" | "sent";

function Orb({ state, reduced }: { state: OrbState; reduced: boolean }) {
  const shell = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Mesh>(null);
  const mat = useRef<THREE.MeshStandardMaterial>(null);
  const speed = useRef(0.2);
  const pulse = useRef(0);

  useFrame((s, dt) => {
    const want = state === "typing" ? 0.9 : state === "sent" ? 1.6 : 0.2;
    speed.current = THREE.MathUtils.lerp(speed.current, reduced ? 0 : want, 0.05);
    pulse.current = THREE.MathUtils.lerp(pulse.current, state === "sent" ? 1 : 0, 0.06);

    if (shell.current) {
      shell.current.rotation.y += dt * speed.current;
      shell.current.rotation.x += dt * speed.current * 0.5;
      // the pointer tilts the orb, so it feels responsive and tactile
      shell.current.position.x = THREE.MathUtils.lerp(shell.current.position.x, s.pointer.x * 0.25, 0.05);
      shell.current.position.y = THREE.MathUtils.lerp(shell.current.position.y, s.pointer.y * 0.25, 0.05);
    }
    if (core.current) {
      const k = 1 + Math.sin(s.clock.elapsedTime * 2) * 0.04 * (reduced ? 0 : 1) + pulse.current * 0.25;
      core.current.scale.setScalar(k);
    }
    if (mat.current) {
      mat.current.emissiveIntensity = 0.5 + pulse.current * 1.4 + (state === "typing" ? 0.3 : 0);
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 3, 4]} intensity={40} color="#c8a45c" />
      <pointLight position={[-3, -2, 2]} intensity={30} color="#2f8aa0" />
      <mesh ref={shell}>
        <icosahedronGeometry args={[1.25, 2]} />
        <meshStandardMaterial color="#ede6d8" wireframe transparent opacity={0.6} />
      </mesh>
      <mesh ref={core}>
        <sphereGeometry args={[0.7, 48, 48]} />
        <meshStandardMaterial
          ref={mat}
          color="#c8a45c"
          metalness={0.9}
          roughness={0.25}
          emissive="#8a6a2c"
          emissiveIntensity={0.5}
        />
      </mesh>
    </>
  );
}

export default function ContactOrb({ state }: { state: OrbState }) {
  const reduced = usePrefersReducedMotion();
  return (
    <div className="orb" aria-hidden="true">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 4.2], fov: 40 }} gl={{ alpha: true, antialias: true }}>
        <Orb state={state} reduced={reduced} />
      </Canvas>
    </div>
  );
}
