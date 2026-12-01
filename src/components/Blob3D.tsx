"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function Blob() {
  const mesh = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  useFrame((state, delta) => {
    const m = mesh.current;
    if (!m) return;
    // tilt toward the pointer
    m.rotation.x = THREE.MathUtils.damp(m.rotation.x, state.pointer.y * -0.6, 4, delta);
    m.rotation.y = THREE.MathUtils.damp(m.rotation.y, state.pointer.x * 0.8 + state.clock.elapsedTime * 0.15, 4, delta);
    const target = pressed ? 0.85 : hovered ? 1.12 : 1;
    const s = THREE.MathUtils.damp(m.scale.x, target, 6, delta);
    m.scale.setScalar(s);
  });

  return (
    <Float speed={1.6} rotationIntensity={0.4} floatIntensity={1.2}>
      <mesh
        ref={mesh}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => {
          setHovered(false);
          setPressed(false);
        }}
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
      >
        <icosahedronGeometry args={[1.25, 64]} />
        <MeshDistortMaterial
          color="#fbeef6"
          roughness={0.15}
          metalness={0.1}
          distort={hovered ? 0.5 : 0.35}
          speed={hovered ? 3 : 1.6}
        />
      </mesh>
    </Float>
  );
}

function Pebble({ position, color, size }: { position: [number, number, number]; color: string; size: number }) {
  return (
    <Float speed={2.4} floatIntensity={2} rotationIntensity={2}>
      <mesh position={position}>
        <sphereGeometry args={[size, 48, 48]} />
        <meshStandardMaterial color={color} roughness={0.25} metalness={0.05} />
      </mesh>
    </Float>
  );
}

/** Interactive pastel blob that follows the mouse and wobbles on hover / press. */
export default function Blob3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[-4, 3, 4]} intensity={1.6} color="#a9d6ff" />
      <directionalLight position={[4, -2, 3]} intensity={1.6} color="#ffbfd8" />
      <pointLight position={[0, 4, -2]} intensity={30} color="#cdb4ff" />
      <Blob />
      <Pebble position={[1.5, 1.0, -0.5]} color="#ffd0e2" size={0.22} />
      <Pebble position={[-1.8, -1.2, 0.3]} color="#bfe3ff" size={0.3} />
      <Pebble position={[1.2, -1.2, 0.6]} color="#dccbff" size={0.16} />
    </Canvas>
  );
}
