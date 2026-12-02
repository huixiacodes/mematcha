'use client';

/**
 * "Bloom Nest" deer — an original 3D scene inspired by Thrine's Bloom Nest template:
 * a deer silhouette covered in swaying grass and pearly blossoms, standing on a
 * flowering nest, with blossom antlers and petals drifting off in the breeze.
 *
 * Scroll progress (0 → 1) is read from `heroProgress` so the camera can dive into
 * the blossoms (the seedwell-style hero effect) without re-rendering React.
 */

/* eslint-disable react-hooks/immutability -- three.js objects are mutated per frame inside useFrame, the standard R3F pattern */
import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { MeshSurfaceSampler } from 'three/examples/jsm/math/MeshSurfaceSampler.js';

export const heroProgress = { current: 0 };

// ── deterministic random so the scene looks the same on every load ──────────
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ── the deer, sculpted from soft primitives (the fur hides the seams) ───────
function ellipsoid(sx: number, sy: number, sz: number, x: number, y: number, z: number, rz = 0, ry = 0) {
  const g = new THREE.SphereGeometry(1, 36, 24);
  g.scale(sx, sy, sz);
  g.rotateZ(rz);
  g.rotateY(ry);
  g.translate(x, y, z);
  return g.toNonIndexed();
}
function capsule(r: number, len: number, x: number, y: number, z: number, rz = 0) {
  const g = new THREE.CapsuleGeometry(r, len, 6, 14);
  g.rotateZ(rz);
  g.translate(x, y, z);
  return g.toNonIndexed();
}

function deerGeometry() {
  // slender, elegant proportions: small barrel, long legs, long neck, fine head
  const parts = [
    ellipsoid(0.92, 0.42, 0.36, 0, 2.0, 0), // barrel
    ellipsoid(0.46, 0.5, 0.34, 0.66, 2.08, 0), // chest
    ellipsoid(0.46, 0.48, 0.36, -0.7, 2.08, 0, 0.15), // rump
    ellipsoid(0.24, 0.46, 0.2, -0.72, 1.7, 0.15), // haunches
    ellipsoid(0.24, 0.46, 0.2, -0.72, 1.7, -0.15),
    ellipsoid(0.2, 0.36, 0.16, 0.74, 1.74, 0.13), // shoulders
    ellipsoid(0.2, 0.36, 0.16, 0.74, 1.74, -0.13),
    capsule(0.15, 0.95, 1.0, 2.72, 0, -0.42), // neck
    ellipsoid(0.27, 0.22, 0.19, 1.34, 3.24, 0, -0.15), // skull
    ellipsoid(0.27, 0.12, 0.12, 1.62, 3.12, 0, -0.42), // long muzzle
    ellipsoid(0.24, 0.085, 0.05, 1.2, 3.46, 0.21, 0.7, -0.55), // big ears
    ellipsoid(0.24, 0.085, 0.05, 1.2, 3.46, -0.21, 0.7, 0.55),
    capsule(0.055, 1.45, 0.76, 0.95, 0.15, -0.03), // front legs
    capsule(0.055, 1.45, 0.9, 0.95, -0.12, -0.12),
    capsule(0.065, 1.3, -0.8, 0.92, 0.15, 0.1), // hind legs
    capsule(0.065, 1.3, -0.66, 0.92, -0.15, -0.06),
    ellipsoid(0.14, 0.09, 0.07, -1.16, 2.3, 0, 0.7), // tail
  ];
  parts.forEach((p) => p.deleteAttribute('uv'));
  return mergeGeometries(parts)!;
}

// antler branches (deer-local space), mirrored left / right
const ANTLERS: [number, number, number][][] = [
  [[1.3, 3.42, 0.08], [1.24, 3.72, 0.2], [1.1, 4.02, 0.32], [0.98, 4.28, 0.4]],
  [[1.23, 3.75, 0.21], [1.4, 3.98, 0.27], [1.48, 4.16, 0.3]],
  [[1.1, 4.02, 0.32], [1.22, 4.24, 0.44], [1.26, 4.4, 0.47]],
  [[1.03, 4.18, 0.37], [0.86, 4.34, 0.38], [0.76, 4.44, 0.36]],
];
function antlerCurves() {
  const curves: THREE.CatmullRomCurve3[] = [];
  for (const side of [1, -1])
    for (const pts of ANTLERS) curves.push(new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(x, y, z * side))));
  return curves;
}

// ── instanced geometry ──────────────────────────────────────────────────────
function bladeGeometry() {
  const g = new THREE.PlaneGeometry(0.035, 1, 1, 4);
  g.translate(0, 0.5, 0);
  const pos = g.attributes.position;
  const colors: number[] = [];
  const base = new THREE.Color('#2e5a26');
  const tip = new THREE.Color('#a9c95f');
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    pos.setX(i, pos.getX(i) * (1 - y * 0.92)); // taper to a point
    const c = base.clone().lerp(tip, Math.pow(y, 0.8));
    colors.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  return g;
}

function petalShape() {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.quadraticCurveTo(-0.42, 0.55, 0, 1);
  s.quadraticCurveTo(0.42, 0.55, 0, 0);
  return s;
}

function flowerGeometry() {
  const petals: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 5; i++) {
    const g = new THREE.ShapeGeometry(petalShape(), 4);
    g.rotateZ((i / 5) * Math.PI * 2);
    petals.push(g.toNonIndexed());
  }
  const g = mergeGeometries(petals)!;
  g.deleteAttribute('uv');
  g.rotateX(-Math.PI / 2);
  const pos = g.attributes.position;
  const colors: number[] = [];
  const heart = new THREE.Color('#ffe08a');
  const edge = new THREE.Color('#ffffff');
  for (let i = 0; i < pos.count; i++) {
    const r = Math.hypot(pos.getX(i), pos.getZ(i));
    pos.setY(i, r * r * 0.28); // cup the petals
    const c = heart.clone().lerp(edge, Math.min(1, r * 3.2));
    colors.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  g.computeVertexNormals();
  return g;
}

function singlePetal() {
  const g = new THREE.ShapeGeometry(petalShape(), 3);
  g.translate(0, -0.5, 0);
  return g;
}

const UP = new THREE.Vector3(0, 1, 0);

type Sample = { p: THREE.Vector3; n: THREE.Vector3 };
function sampleSurface(mesh: THREE.Mesh, count: number) {
  const sampler = new MeshSurfaceSampler(mesh).build();
  const out: Sample[] = [];
  for (let i = 0; i < count; i++) {
    const p = new THREE.Vector3();
    const n = new THREE.Vector3();
    sampler.sample(p, n);
    out.push({ p, n });
  }
  return out;
}

// ── the scene ───────────────────────────────────────────────────────────────
function BloomNest() {
  const grassRef = useRef<THREE.InstancedMesh>(null);
  const flowerRef = useRef<THREE.InstancedMesh>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  const data = useMemo(() => {
    const r = rng(7);
    const deer = new THREE.Mesh(deerGeometry());
    const nestGeo = new THREE.CircleGeometry(2.7, 64).toNonIndexed();
    nestGeo.rotateX(-Math.PI / 2);
    const nest = new THREE.Mesh(nestGeo);

    const deerS = sampleSurface(deer, 17000);
    const nestS = sampleSurface(nest, 9000);

    // grass
    const grass: THREE.Matrix4[] = [];
    const grassTint: THREE.Color[] = [];
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const spin = new THREE.Quaternion();
    const dir = new THREE.Vector3();
    const jitter = () => new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5);
    const addBlade = (s: Sample, hMin: number, hMax: number, upBias: number) => {
      dir.copy(s.n).multiplyScalar(0.85).addScaledVector(UP, upBias).add(jitter().multiplyScalar(0.55)).normalize();
      q.setFromUnitVectors(UP, dir);
      spin.setFromAxisAngle(dir, r() * Math.PI * 2);
      q.premultiply(spin);
      const h = hMin + r() * (hMax - hMin);
      const w = 0.7 + r() * 0.8;
      m.compose(s.p, q, new THREE.Vector3(w, h, w));
      grass.push(m.clone());
      grassTint.push(new THREE.Color().setHSL(0.24 + (r() - 0.5) * 0.06, 0.35 + r() * 0.25, 0.85 + r() * 0.3));
    };
    deerS.forEach((s) => addBlade(s, 0.05, 0.11, 0.2));
    nestS.forEach((s) => {
      // let the nest rim spill over a little
      const edge = Math.hypot(s.p.x, s.p.z) / 2.7;
      addBlade(s, 0.18 + edge * 0.15, 0.38 + edge * 0.2, 0.2);
    });

    // blossoms
    const flowers: THREE.Matrix4[] = [];
    const flowerTint: THREE.Color[] = [];
    const pinks = ['#ff4f86', '#ff7aa2', '#ff9dbc', '#ffc4d6', '#ffffff', '#fff1f5'].map((c) => new THREE.Color(c));
    const addFlower = (p: THREE.Vector3, n: THREE.Vector3, size: number, palette: THREE.Color[]) => {
      dir.copy(n).addScaledVector(UP, 0.4).add(jitter().multiplyScalar(0.6)).normalize();
      q.setFromUnitVectors(UP, dir);
      spin.setFromAxisAngle(dir, r() * Math.PI * 2);
      q.premultiply(spin);
      m.compose(p, q, new THREE.Vector3(size, size, size));
      flowers.push(m.clone());
      flowerTint.push(palette[Math.floor(r() * palette.length)]);
    };
    const lift = (s: Sample, d: number) => s.p.clone().addScaledVector(s.n, d);
    sampleSurface(deer, 2200).forEach((s) => addFlower(lift(s, 0.07 + r() * 0.04), s.n, 0.035 + r() * 0.04, pinks));
    sampleSurface(deer, 2600).forEach((s) => addFlower(lift(s, 0.06 + r() * 0.03), s.n, 0.016 + r() * 0.014, pinks.slice(4)));
    sampleSurface(nest, 2400).forEach((s) => {
      const edge = Math.hypot(s.p.x, s.p.z) / 2.7;
      addFlower(lift(s, 0.22 + edge * 0.18), s.n, 0.06 + r() * 0.07, edge > 0.75 ? pinks.slice(3) : pinks);
    });
    sampleSurface(nest, 2600).forEach((s) => addFlower(lift(s, 0.24), s.n, 0.025 + r() * 0.02, pinks.slice(4)));

    // blossom antlers (the "glass tree" moment the camera dives into)
    const curves = antlerCurves();
    const pearl = ['#ffffff', '#fff6f9', '#ffe4ee', '#ffd0e0', '#ffffff'].map((c) => new THREE.Color(c));
    curves.forEach((c, ci) => {
      const n = ci % 4 === 0 ? 110 : 60;
      for (let i = 0; i < n; i++) {
        const t = Math.pow(r(), 0.7);
        const p = c.getPoint(t).add(jitter().multiplyScalar(0.06 + t * 0.1));
        addFlower(p, jitter().normalize(), 0.03 + r() * 0.035, pearl);
      }
    });
    const twigs = curves.map((c, i) => new THREE.TubeGeometry(c, 24, i % 4 === 0 ? 0.026 : 0.017, 6));

    return { grass, grassTint, flowers, flowerTint, twigs };
  }, []);

  const blade = useMemo(() => bladeGeometry(), []);
  const flower = useMemo(() => flowerGeometry(), []);

  const grassMat = useMemo(() => {
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.85 });
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = uniforms.uTime;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nuniform float uTime;')
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          float h = position.y;
          vec3 ip = vec3(instanceMatrix[3]);
          float sway = sin(uTime * 1.7 + ip.x * 2.3 + ip.z * 1.9) * 0.22 + sin(uTime * 3.1 + ip.y * 4.0) * 0.06;
          transformed.x += sway * h * h;
          transformed.z += cos(uTime * 1.3 + ip.y * 2.1) * 0.12 * h * h;`
        );
    };
    return mat;
  }, [uniforms]);

  const flowerMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        vertexColors: true,
        side: THREE.DoubleSide,
        roughness: 0.38,
        sheen: 1,
        sheenColor: new THREE.Color('#ffd1e3'),
        iridescence: 0.25,
        iridescenceIOR: 1.3,
      }),
    []
  );

  useEffect(() => {
    const g = grassRef.current!;
    data.grass.forEach((mm, i) => {
      g.setMatrixAt(i, mm);
      g.setColorAt(i, data.grassTint[i]);
    });
    g.instanceMatrix.needsUpdate = true;
    if (g.instanceColor) g.instanceColor.needsUpdate = true;
    const f = flowerRef.current!;
    data.flowers.forEach((mm, i) => {
      f.setMatrixAt(i, mm);
      f.setColorAt(i, data.flowerTint[i]);
    });
    f.instanceMatrix.needsUpdate = true;
    if (f.instanceColor) f.instanceColor.needsUpdate = true;
  }, [data]);

  useFrame((_, delta) => {
    uniforms.uTime.value += Math.min(delta, 0.05);
  });

  return (
    <group>
      <instancedMesh ref={grassRef} args={[blade, grassMat, data.grass.length]} frustumCulled={false} />
      <instancedMesh ref={flowerRef} args={[flower, flowerMat, data.flowers.length]} frustumCulled={false} />
      {data.twigs.map((g, i) => (
        <mesh key={i} geometry={g}>
          <meshStandardMaterial color="#7a6460" roughness={0.9} />
        </mesh>
      ))}
      {/* the nest: a clean mossy disc floating over a soft shadow */}
      <mesh position={[0, -0.11, 0]}>
        <cylinderGeometry args={[2.72, 2.6, 0.22, 72]} />
        <meshStandardMaterial color="#6f8f45" roughness={1} />
      </mesh>
      <mesh position={[0, -0.3, 0]}>
        <cylinderGeometry args={[2.6, 2.35, 0.18, 72]} />
        <meshStandardMaterial color="#c9b6a8" roughness={1} />
      </mesh>
      <SoftShadow />
    </group>
  );
}

/** a blurred radial shadow under the floating nest (no external assets) */
function SoftShadow() {
  const tex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d')!;
    const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, 'rgba(70,50,100,0.32)');
    grd.addColorStop(1, 'rgba(70,50,100,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }, []);
  return (
    <mesh position={[0, -1.6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[7.5, 7.5]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} />
    </mesh>
  );
}

/** petals drifting off the deer in the breeze */
function Petals({ count = 380 }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const geo = useMemo(() => singlePetal(), []);
  const state = useMemo(() => {
    const r = rng(42);
    return Array.from({ length: count }, () => ({
      p: new THREE.Vector3(-2.6 + r() * 5.6, -2.5 + r() * 8, -2 + r() * 4),
      v: new THREE.Vector3(0.12 + r() * 0.25, -(0.12 + r() * 0.22), (r() - 0.5) * 0.1),
      rot: new THREE.Euler(r() * 6, r() * 6, r() * 6),
      spin: new THREE.Vector3((r() - 0.5) * 2, (r() - 0.5) * 2, (r() - 0.5) * 2),
      s: 0.035 + r() * 0.045,
      phase: r() * 6.28,
    }));
  }, [count]);

  useEffect(() => {
    const mesh = ref.current!;
    const pinks = ['#ff6f9c', '#ff9ebd', '#ffd3e1', '#ffffff'].map((c) => new THREE.Color(c));
    state.forEach((_, i) => mesh.setColorAt(i, pinks[i % pinks.length]));
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [state]);

  const m = useMemo(() => new THREE.Matrix4(), []);
  const q = useMemo(() => new THREE.Quaternion(), []);
  const sv = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = clock.elapsedTime;
    const mesh = ref.current;
    if (!mesh) return;
    state.forEach((s, i) => {
      s.p.x += (s.v.x + Math.sin(t * 0.8 + s.phase) * 0.12) * dt;
      s.p.y += s.v.y * dt;
      s.p.z += (s.v.z + Math.cos(t * 0.6 + s.phase) * 0.08) * dt;
      s.rot.x += s.spin.x * dt;
      s.rot.y += s.spin.y * dt;
      s.rot.z += s.spin.z * dt;
      if (s.p.y < -3 || s.p.x > 4.5) {
        s.p.set(-1.6 + Math.random() * 3.6, 1.6 + Math.random() * 3.4, -1.2 + Math.random() * 2.4);
      }
      q.setFromEuler(s.rot);
      m.compose(s.p, q, sv.set(s.s, s.s, s.s));
      mesh.setMatrixAt(i, m);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[geo, undefined, count]} frustumCulled={false}>
      <meshStandardMaterial side={THREE.DoubleSide} roughness={0.5} />
    </instancedMesh>
  );
}

// camera path: a calm 3/4 view → a slow dive into the blossom antlers
const CAM_START = new THREE.Vector3(6.4, 3.9, 15.2);
const CAM_END = new THREE.Vector3(2.4, 4.05, 1.6);
const LOOK_START = new THREE.Vector3(0.25, 3.75, 0);
const LOOK_END = new THREE.Vector3(1.12, 3.95, 0.2);

function Rig() {
  const { camera, pointer } = useThree();
  const look = useMemo(() => new THREE.Vector3(), []);
  const pos = useMemo(() => new THREE.Vector3(), []);
  const eased = useRef(0);
  useFrame((_, delta) => {
    const target = heroProgress.current;
    eased.current += (target - eased.current) * Math.min(1, delta * 4);
    const k = eased.current;
    const e = k * k * (3 - 2 * k); // smoothstep
    pos.lerpVectors(CAM_START, CAM_END, e);
    pos.x += pointer.x * 0.5 * (1 - e);
    pos.y += pointer.y * 0.3 * (1 - e);
    camera.position.lerp(pos, Math.min(1, delta * 6));
    look.lerpVectors(LOOK_START, LOOK_END, e);
    camera.lookAt(look);
  });
  return null;
}

function Float({ children }: { children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.position.y = Math.sin(clock.elapsedTime * 0.6) * 0.06;
  });
  return <group ref={ref}>{children}</group>;
}

export default function BloomDeer({ className = '' }: { className?: string }) {
  return (
    <Canvas
      className={className}
      dpr={[1, 1.75]}
      camera={{ fov: 32, position: CAM_START.toArray(), near: 0.05, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
    >
      <fog attach="fog" args={['#efe9f6', 15, 32]} />
      <hemisphereLight args={['#ffffff', '#c7b3dc', 1.5]} />
      <directionalLight position={[5, 9, 7]} intensity={2.4} color="#fff3ea" />
      <directionalLight position={[-6, 3, -5]} intensity={1.2} color="#d7dcff" />
      <Float>
        <BloomNest />
      </Float>
      <Petals />
      <Rig />
    </Canvas>
  );
}
