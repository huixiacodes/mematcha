'use client';

/* eslint-disable react-hooks/immutability -- three.js objects are mutated per frame inside useFrame (standard R3F pattern) */

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { Project } from '@/data/content';
import { scroll } from './scroll';
import { makePoster } from './poster';

const SLOTS = 13; // cards drawn around the active one
const W = 2.7;
const H = 2.25;

const vertex = /* glsl */ `
  uniform float uT;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 p = position;
    float t = clamp(uT, -3.0, 3.0);
    // curl the card like a page as it moves away from the centre
    p.z += (p.x * p.x) * 0.16 * t - sin(uv.y * 3.14159) * 0.12 * abs(t);
    p.x += p.y * 0.06 * t;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const fragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uOpacity;
  uniform float uAspect; // texture aspect / card aspect
  uniform float uT;
  varying vec2 vUv;
  void main() {
    vec2 uv = vUv;
    // object-fit: cover
    if (uAspect > 1.0) uv.x = (uv.x - 0.5) / uAspect + 0.5;
    else uv.y = (uv.y - 0.5) * uAspect + 0.5;
    vec4 c = texture2D(uMap, uv);
    // a touch of shade on the curl
    float shade = 1.0 - abs(uT) * 0.05 * (1.0 - vUv.x);
    gl_FragColor = vec4(c.rgb * shade, c.a * uOpacity);
    #include <colorspace_fragment>
  }
`;

// where a card sits for a given offset t from the active card
function place(t: number, out: THREE.Object3D, scale: number) {
  const compress = (v: number, k: number) => (v < 1 ? v : 1 + (v - 1) * k);
  let x: number, y: number;
  if (t >= 0) {
    const f = compress(t, 0.3);
    x = -0.35 - 0.8 * f;
    y = -2.15 * f;
  } else {
    const g = compress(-t, 0.26);
    x = -0.35 + 1.4 * g;
    y = 2.85 * g;
  }
  out.position.set(x * scale, y * scale, -Math.abs(t) * 0.45);
  out.rotation.set(t * 0.32, -t * 0.12, -0.05 - t * 0.02);
  out.scale.setScalar(scale);
}

function Cards({ projects, onActive }: { projects: Project[]; onActive: (i: number) => void }) {
  const { size } = useThree();
  const n = projects.length;
  const refs = useRef<THREE.Mesh[]>([]);
  const lastActive = useRef(-1);

  const textures = useMemo(() => {
    return projects.map((p, i) => {
      if (p.image) {
        const tex = new THREE.TextureLoader().load(p.image, (t) => {
          t.userData.aspect = t.image.width / t.image.height;
        });
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.userData.aspect = W / H;
        return tex;
      }
      const tex = new THREE.CanvasTexture(makePoster(p, i, n));
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      tex.userData.aspect = 1200 / 1000;
      return tex;
    });
  }, [projects, n]);

  const geometry = useMemo(() => new THREE.PlaneGeometry(W, H, 40, 40), []);
  const materials = useMemo(
    () =>
      Array.from(
        { length: SLOTS },
        () =>
          new THREE.ShaderMaterial({
            vertexShader: vertex,
            fragmentShader: fragment,
            transparent: true,
            depthTest: false,
            depthWrite: false,
            side: THREE.DoubleSide,
            uniforms: { uMap: { value: null }, uOpacity: { value: 1 }, uAspect: { value: 1 }, uT: { value: 0 } },
          })
      ),
    []
  );

  useEffect(() => () => textures.forEach((t) => t.dispose()), [textures]);

  useFrame((_, delta) => {
    const k = Math.min(1, delta * (scroll.reduced ? 30 : 5.5));
    scroll.current += (scroll.target - scroll.current) * k;
    const cur = scroll.current;
    const base = Math.floor(cur);
    const scale = size.width < 700 ? 0.56 : size.width < 1100 ? 0.78 : 1;
    for (let s = 0; s < SLOTS; s++) {
      const slot = base + s - 5;
      const t = slot - cur;
      const mesh = refs.current[s];
      if (!mesh) continue;
      const m = materials[s];
      const idx = ((slot % n) + n) % n;
      const tex = textures[idx];
      m.uniforms.uMap.value = tex;
      m.uniforms.uT.value = t;
      m.uniforms.uAspect.value = (tex.userData.aspect ?? W / H) / (W / H);
      m.uniforms.uOpacity.value = 1 - THREE.MathUtils.smoothstep(Math.abs(t), 3.2, 5);
      place(t, mesh, scale);
      mesh.renderOrder = 100 - Math.round(Math.abs(t) * 10);
    }
    const active = ((Math.round(cur) % n) + n) % n;
    if (active !== lastActive.current) {
      lastActive.current = active;
      onActive(active);
    }
  });

  return (
    <group position={[size.width < 700 ? 0.35 : 0, size.width < 1024 && size.height > size.width ? 0.85 : 0, 0]}>
      {materials.map((m, s) => (
        <mesh
          key={s}
          ref={(el) => {
            if (el) refs.current[s] = el;
          }}
          geometry={geometry}
          material={m}
          frustumCulled={false}
        />
      ))}
    </group>
  );
}

export default function Ribbon({ projects, onActive }: { projects: Project[]; onActive: (i: number) => void }) {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, 2]}
      camera={{ fov: 35, position: [0, 0, 10] }}
      gl={{ antialias: true, alpha: true }}
      style={{ pointerEvents: 'none' }}
    >
      <Cards projects={projects} onActive={onActive} />
    </Canvas>
  );
}
