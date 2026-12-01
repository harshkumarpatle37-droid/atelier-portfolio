"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";
import { attachPointer, pointer } from "@/lib/pointer";
import CameraModel from "./CameraModel";

/* ---------- Fluid gradient background (full-screen shader) ---------- */

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = position.xy * 0.5 + 0.5;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uRes;
  uniform vec2 uMouse;
  uniform float uScroll;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
               mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = p * 2.02 + 7.1;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    uv.x *= uRes.x / uRes.y;
    float t = uTime * 0.045;

    // the pointer gently bends the flow
    vec2 m = uMouse * vec2(uRes.x / uRes.y, 1.0);
    float d = distance(uv, m);
    uv += (m - uv) * 0.08 * exp(-d * 2.2);
    uv.y += uScroll * 0.18;

    vec2 q = vec2(fbm(uv * 1.3 + t), fbm(uv * 1.3 + vec2(5.2, 1.3) - t));
    vec2 r = vec2(fbm(uv * 1.3 + 3.0 * q + vec2(1.7, 9.2) + t * 1.4),
                  fbm(uv * 1.3 + 3.0 * q + vec2(8.3, 2.8) - t));
    float f = fbm(uv * 1.1 + 3.0 * r);

    vec3 ink   = vec3(0.027, 0.031, 0.047);
    vec3 wine  = vec3(0.235, 0.075, 0.150);
    vec3 teal  = vec3(0.040, 0.175, 0.210);
    vec3 brass = vec3(0.780, 0.610, 0.330);

    vec3 c = mix(ink, wine, smoothstep(0.25, 0.85, f));
    c = mix(c, teal, smoothstep(0.35, 1.0, length(q)) * 0.85);
    c += brass * pow(smoothstep(0.55, 1.0, f * length(r) * 1.5), 3.0) * 0.22;

    // vignette keeps text areas calm
    vec2 vc = vUv - 0.5;
    c *= 1.0 - dot(vc, vc) * 0.9;
    gl_FragColor = vec4(c, 1.0);
  }
`;

function FluidPlane({ reduced }: { reduced: boolean }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const size = useThree((s) => s.size);
  const mouse = useRef(new THREE.Vector2(0.5, 0.5));

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(1, 1) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uScroll: { value: 0 },
    }),
    []
  );

  useFrame((_, delta) => {
    const m = mat.current;
    if (!m) return;
    if (!reduced) m.uniforms.uTime.value += delta;
    mouse.current.lerp(new THREE.Vector2(pointer.x * 0.5 + 0.5, pointer.y * 0.5 + 0.5), 1 - Math.pow(0.001, delta));
    m.uniforms.uMouse.value.copy(mouse.current);
    m.uniforms.uRes.value.set(size.width, size.height);
    m.uniforms.uScroll.value = window.scrollY / Math.max(1, window.innerHeight);
  });

  return (
    <mesh frustumCulled={false} renderOrder={-1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}

/* ---------- Floating accents (the camera is the hero object) ---------- */

function Accents({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const ico = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);
  const viewport = useThree((s) => s.viewport);
  const narrow = viewport.width < 6;

  useFrame((state) => {
    const t = reduced ? 0 : state.clock.elapsedTime;
    const scroll = window.scrollY / Math.max(1, window.innerHeight);

    if (group.current) {
      group.current.position.y = scroll * 1.4;
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, pointer.x * 0.25, 0.04);
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -pointer.y * 0.15, 0.04);
    }
    if (ico.current) {
      ico.current.position.y = Math.sin(t * 0.5 + 2) * 0.22 - 0.9;
      ico.current.rotation.x = -t * 0.12;
      ico.current.rotation.z = t * 0.16;
    }
    if (ring.current) {
      ring.current.position.y = Math.sin(t * 0.7 + 4) * 0.15 + (narrow ? 1.1 : -1.2);
      ring.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.3) * 0.2;
      ring.current.rotation.y = t * 0.2;
    }
  });

  return (
    <group ref={group}>
      <mesh ref={ico} position={[-viewport.width * (narrow ? 0.3 : 0.3), -0.9, -1]} scale={narrow ? 0.5 : 0.95}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color="#ede6d8" wireframe transparent opacity={0.5} />
      </mesh>
      <mesh ref={ring} position={[viewport.width * (narrow ? 0.05 : 0.32), narrow ? 1.1 : -1.2, -2.5]} scale={narrow ? 0.5 : 0.8}>
        <torusGeometry args={[1, 0.06, 24, 160]} />
        <meshStandardMaterial color="#4a1830" metalness={0.8} roughness={0.3} emissive="#3b1124" emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}

export default function Scene() {
  const reduced = usePrefersReducedMotion();
  useEffect(() => attachPointer(), []);

  return (
    <div className="scene" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 40 }}
        gl={{ antialias: true, powerPreference: "high-performance", alpha: false }}
      >
        <FluidPlane reduced={reduced} />

        {/* Studio light built from shapes, so nothing is downloaded for reflections. */}
        <Environment resolution={256} frames={1}>
          <Lightformer form="rect" intensity={9} color="#ffe6bd" position={[0, 5, -3]} scale={[12, 3, 1]} />
          <Lightformer form="rect" intensity={8} color="#7fd0e0" position={[-6, 1, 1]} rotation-y={Math.PI / 2} scale={[3, 7, 1]} />
          <Lightformer form="rect" intensity={9} color="#ffcf8a" position={[6, 1, 1]} rotation-y={-Math.PI / 2} scale={[3, 7, 1]} />
          <Lightformer form="ring" intensity={6} color="#c8a45c" position={[0, 1, -6]} scale={5} />
          <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, -4, 3]} scale={[10, 2, 1]} />
        </Environment>
        <ambientLight intensity={0.35} />
        <pointLight position={[3, 3, 5]} intensity={70} color="#ffd9a0" />
        <pointLight position={[-4, -1, 4]} intensity={50} color="#5fb3c7" />

        <Suspense fallback={null}>
          <CameraModel reduced={reduced} />
        </Suspense>
        <Accents reduced={reduced} />
      </Canvas>
    </div>
  );
}
