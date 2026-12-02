/**
 * Evelyn's stylised 3D avatar, built in code (no model file needed):
 * long wavy black hair, soft-blue scoop-neck crop top, grey wide-leg sweats,
 * white Samba-style sneakers (black stripes, gum sole), a gold necklace —
 * and an iced matcha in hand. `update(time)` plays a gentle walk cycle.
 */
import * as THREE from 'three';

const C = {
  skin: '#f4d6c4',
  skinShade: '#e9bfa9',
  hair: '#16130f',
  hairShine: '#2e2823',
  top: '#7c9cc2',
  sweats: '#c8c8cb',
  sweatsDark: '#b3b3b8',
  sneaker: '#f7f6f2',
  stripe: '#151515',
  gum: '#b98a55',
  gold: '#d9b25a',
  gem: '#9cc8e0',
  matcha: '#8cb25a',
  milk: '#e6edd2',
  eye: '#2a1d1a',
  blush: '#f2a6a6',
};

const mat = (color: string, opts: Partial<THREE.MeshStandardMaterialParameters> = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.75, ...opts });

function mesh(geo: THREE.BufferGeometry, m: THREE.Material, pos?: [number, number, number], rot?: [number, number, number], scale?: [number, number, number]) {
  const o = new THREE.Mesh(geo, m);
  if (pos) o.position.set(...pos);
  if (rot) o.rotation.set(...rot);
  if (scale) o.scale.set(...scale);
  o.castShadow = true;
  return o;
}

function pivot(x: number, y: number, z: number, ...children: THREE.Object3D[]) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  children.forEach((c) => g.add(c));
  return g;
}

/** a wavy lock of hair hanging from `start`, as a tapered tube */
function lock(start: THREE.Vector3, length: number, side: number, phase: number, radius: number, m: THREE.Material) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    pts.push(
      new THREE.Vector3(
        start.x + side * (0.02 + t * 0.05) + Math.sin(t * 9 + phase) * 0.018 * t,
        start.y - t * length,
        start.z + Math.cos(t * 7 + phase) * 0.015 * t - t * 0.02
      )
    );
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  const geo = new THREE.TubeGeometry(curve, 40, radius, 8, false);
  // taper towards the tips
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    const seg = Math.floor(i / 9) / 40; // 9 = radialSegments + 1
    const center = curve.getPoint(Math.min(1, seg));
    v.fromBufferAttribute(pos, i).sub(center).multiplyScalar(1 - seg * 0.55).add(center);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return mesh(geo, m);
}

function sneaker(side: number) {
  const g = new THREE.Group();
  const upper = mat(C.sneaker, { roughness: 0.45 });
  const stripe = mat(C.stripe, { roughness: 0.5 });
  const gum = mat(C.gum, { roughness: 0.9 });
  // low-profile upper
  const body = new THREE.CapsuleGeometry(0.048, 0.13, 6, 14);
  body.rotateX(Math.PI / 2);
  g.add(mesh(body, upper, [0, 0.035, 0.035], undefined, [1, 0.78, 1]));
  // gum sole
  const sole = new THREE.BoxGeometry(0.1, 0.022, 0.25);
  g.add(mesh(sole, gum, [0, -0.004, 0.035]));
  // three black stripes on the outer side
  for (let i = 0; i < 3; i++) {
    const s = new THREE.BoxGeometry(0.004, 0.06, 0.012);
    const m = mesh(s, stripe, [side * 0.05, 0.038, 0.02 + i * 0.022], [0.55, 0, 0]);
    g.add(m);
  }
  // little suede toe cap
  g.add(mesh(new THREE.SphereGeometry(0.046, 16, 10), mat('#ecebe6', { roughness: 0.8 }), [0, 0.028, 0.135], undefined, [1, 0.6, 0.9]));
  return g;
}

function matchaCup() {
  const g = new THREE.Group();
  const cup = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.08, transparent: true, opacity: 0.32, clearcoat: 1 });
  g.add(mesh(new THREE.CylinderGeometry(0.046, 0.036, 0.13, 24, 1, true), cup));
  // layered iced matcha latte
  g.add(mesh(new THREE.CylinderGeometry(0.042, 0.035, 0.07, 24), mat(C.matcha, { roughness: 0.4 }), [0, -0.025, 0]));
  g.add(mesh(new THREE.CylinderGeometry(0.044, 0.042, 0.035, 24), mat(C.milk, { roughness: 0.4 }), [0, 0.027, 0]));
  // ice cubes
  const ice = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.1, transparent: true, opacity: 0.55 });
  [[-0.015, 0.02, 0.01], [0.016, 0.03, -0.008], [0.004, 0.012, 0.02]].forEach(([x, y, z]) =>
    g.add(mesh(new THREE.BoxGeometry(0.02, 0.02, 0.02), ice, [x, y, z], [0.4, 0.6, 0.2]))
  );
  // dome lid + straw
  g.add(mesh(new THREE.SphereGeometry(0.047, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), cup, [0, 0.065, 0], undefined, [1, 0.45, 1]));
  g.add(mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.16, 8), mat('#2f7d4f', { roughness: 0.4 }), [0.01, 0.12, 0], [0, 0, -0.12]));
  return g;
}

export function createAvatar() {
  const root = new THREE.Group();
  root.name = 'EvelynAvatar';

  const skin = mat(C.skin, { roughness: 0.6 });
  const top = mat(C.top, { roughness: 0.85 });
  const sweats = mat(C.sweats, { roughness: 0.95 });
  const hair = mat(C.hair, { roughness: 0.45, metalness: 0.05 });
  const gold = mat(C.gold, { roughness: 0.25, metalness: 0.9 });

  // proportions: a touch shorter & softer than real life (~1.5 units tall)
  const HIP_Y = 0.72;
  const hips = pivot(0, HIP_Y, 0);
  root.add(hips);

  // ── legs: wide-leg sweats + sneakers ───────────────────────────────
  const legs: THREE.Group[] = [];
  const knees: THREE.Group[] = [];
  for (const side of [1, -1]) {
    const thigh = new THREE.CylinderGeometry(0.075, 0.09, 0.36, 18);
    const shin = new THREE.CylinderGeometry(0.09, 0.125, 0.36, 18, 1, true);
    const knee = pivot(0, -0.34, 0, mesh(shin, sweats, [0, -0.17, 0]), mesh(new THREE.CircleGeometry(0.125, 18), mat(C.sweatsDark), [0, -0.35, 0], [Math.PI / 2, 0, 0]));
    const shoe = sneaker(side);
    shoe.position.set(0, -0.375, 0.0);
    knee.add(shoe);
    const leg = pivot(side * 0.085, -0.02, 0, mesh(thigh, sweats, [0, -0.17, 0]), knee);
    hips.add(leg);
    legs.push(leg);
    knees.push(knee);
  }
  // waistband + drawstring
  hips.add(mesh(new THREE.CylinderGeometry(0.155, 0.16, 0.07, 24), mat('#d3d3d6'), [0, 0.005, 0]));
  hips.add(mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.07, 6), mat('#ffffff'), [0.02, -0.03, 0.155]));
  hips.add(mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.07, 6), mat('#ffffff'), [-0.02, -0.03, 0.155]));

  // ── torso ───────────────────────────────────────────────────────────
  const torso = pivot(0, 0.03, 0);
  hips.add(torso);
  torso.add(mesh(new THREE.CylinderGeometry(0.12, 0.135, 0.07, 24), skin, [0, 0.06, 0])); // a little midriff
  torso.add(mesh(new THREE.CylinderGeometry(0.15, 0.125, 0.27, 24), top, [0, 0.225, 0])); // crop top
  torso.add(mesh(new THREE.SphereGeometry(0.15, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), top, [0, 0.355, 0], undefined, [1, 0.42, 0.85])); // shoulders
  // scoop neckline (skin showing) + neck
  torso.add(mesh(new THREE.SphereGeometry(0.075, 18, 10), skin, [0, 0.37, 0.05], undefined, [1, 0.45, 0.55]));
  torso.add(mesh(new THREE.CylinderGeometry(0.042, 0.048, 0.09, 14), skin, [0, 0.43, 0]));
  // necklace with a little blue stone
  torso.add(mesh(new THREE.TorusGeometry(0.06, 0.0025, 6, 32), gold, [0, 0.4, 0.035], [Math.PI / 2.35, 0, 0]));
  torso.add(mesh(new THREE.SphereGeometry(0.009, 10, 8), mat(C.gem, { roughness: 0.1, metalness: 0.2 }), [0, 0.37, 0.088], undefined, [1.3, 0.9, 0.6]));

  // ── arms ────────────────────────────────────────────────────────────
  const arm = (side: number) => {
    const upper = new THREE.CapsuleGeometry(0.036, 0.2, 4, 12);
    const fore = new THREE.CapsuleGeometry(0.032, 0.19, 4, 12);
    const hand = mesh(new THREE.SphereGeometry(0.034, 14, 10), skin, [0, -0.13, 0.005], undefined, [0.85, 1.1, 0.7]);
    const elbow = pivot(0, -0.24, 0, mesh(fore, top, [0, -0.06, 0]), hand);
    const shoulder = pivot(side * 0.165, 0.33, 0, mesh(upper, top, [0, -0.12, 0]), elbow);
    shoulder.rotation.z = side * 0.12;
    torso.add(shoulder);
    return { shoulder, elbow, hand };
  };
  const leftArm = arm(1); // swings
  const rightArm = arm(-1); // holds the matcha
  rightArm.elbow.rotation.x = -1.35;
  rightArm.shoulder.rotation.x = 0.15;
  const cup = matchaCup();
  cup.position.set(0, -0.15, 0.03);
  cup.rotation.x = 1.25;
  rightArm.elbow.add(cup);
  // gold bangle on the swinging wrist
  leftArm.elbow.add(mesh(new THREE.TorusGeometry(0.037, 0.005, 6, 24), gold, [0, -0.09, 0], [Math.PI / 2, 0, 0]));

  // ── head ────────────────────────────────────────────────────────────
  const head = pivot(0, 0.6, 0);
  torso.add(head);
  head.add(mesh(new THREE.SphereGeometry(0.13, 32, 24), skin, [0, 0, 0], undefined, [0.92, 1.05, 0.95]));
  head.add(mesh(new THREE.SphereGeometry(0.07, 18, 12), skin, [0, -0.06, 0.04], undefined, [1, 0.8, 0.9])); // soft chin
  for (const side of [1, -1]) {
    head.add(mesh(new THREE.SphereGeometry(0.016, 14, 10), mat(C.eye, { roughness: 0.2 }), [side * 0.045, 0.005, 0.112], undefined, [1, 1.25, 0.6]));
    head.add(mesh(new THREE.SphereGeometry(0.005, 8, 6), mat('#ffffff', { roughness: 0.1 }), [side * 0.045 + 0.005, 0.012, 0.121]));
    head.add(mesh(new THREE.SphereGeometry(0.022, 12, 8), mat(C.blush, { transparent: true, opacity: 0.55 }), [side * 0.065, -0.035, 0.1], undefined, [1, 0.55, 0.3]));
    head.add(mesh(new THREE.TorusGeometry(0.009, 0.0025, 6, 16), gold, [side * 0.118, -0.045, 0.0], [0, Math.PI / 2, 0])); // hoop earrings
    head.add(mesh(new THREE.BoxGeometry(0.035, 0.005, 0.005), mat(C.hair), [side * 0.047, 0.035, 0.11], [0, 0, side * -0.12])); // brows
  }
  head.add(mesh(new THREE.TorusGeometry(0.018, 0.003, 6, 16, Math.PI), mat('#c9746f'), [0, -0.045, 0.115], [0, 0, Math.PI])); // smile
  head.add(mesh(new THREE.SphereGeometry(0.008, 8, 6), mat(C.skinShade), [0, -0.018, 0.122])); // nose

  // hair: crown cap + long wavy back + face-framing locks (middle part)
  const hairGroup = new THREE.Group();
  head.add(hairGroup);
  hairGroup.add(mesh(new THREE.SphereGeometry(0.138, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.56), hair, [0, 0.008, -0.004], [-0.25, 0, 0], [0.97, 1.08, 1.02]));
  hairGroup.add(mesh(new THREE.SphereGeometry(0.14, 24, 16), hair, [0, -0.1, -0.05], undefined, [1.02, 1.5, 0.72]));
  hairGroup.add(mesh(new THREE.SphereGeometry(0.13, 20, 14), hair, [0, -0.32, -0.07], undefined, [1.15, 1.2, 0.55]));
  const shine = mat(C.hairShine, { roughness: 0.4 });
  const locks: THREE.Object3D[] = [];
  for (let i = 0; i < 26; i++) {
    const side = i % 2 ? 1 : -1;
    const a = (i / 26) * Math.PI * 0.95 + 0.1;
    const x = side * Math.sin(a) * 0.115;
    const z = Math.cos(a) * 0.09 - 0.03;
    const l = lock(new THREE.Vector3(x, -0.03, z), 0.42 + (i % 5) * 0.04, side, i * 1.7, 0.036, i % 4 ? hair : shine);
    hairGroup.add(l);
    locks.push(l);
  }
  // face-framing front locks
  for (const side of [1, -1]) {
    const l = lock(new THREE.Vector3(side * 0.095, 0.02, 0.07), 0.38, side, side * 2, 0.024, hair);
    hairGroup.add(l);
    locks.push(l);
  }

  // ── animation: "walk" cycle, or "idle" portrait pose (breathing + matcha sips) ──
  const update = (t: number, mode: 'walk' | 'idle' = 'walk') => {
    if (mode === 'idle') {
      const breathe = Math.sin(t * 1.6);
      const sip = Math.max(0, Math.sin(t * 0.55) - 0.75) * 4; // every ~11s, lift the cup
      legs[0].rotation.x = legs[1].rotation.x = 0;
      knees[0].rotation.x = knees[1].rotation.x = 0;
      hips.position.y = HIP_Y;
      hips.rotation.y = 0;
      torso.rotation.y = Math.sin(t * 0.4) * 0.05;
      torso.scale.set(1, 1 + breathe * 0.006, 1);
      leftArm.shoulder.rotation.x = Math.sin(t * 0.9) * 0.03;
      leftArm.elbow.rotation.x = -0.1;
      rightArm.shoulder.rotation.x = 0.15 + sip * 0.55;
      rightArm.elbow.rotation.x = -1.35 - sip * 0.35;
      head.rotation.y = Math.sin(t * 0.5) * 0.08;
      head.rotation.x = -sip * 0.08 + Math.sin(t * 0.7) * 0.02;
      head.rotation.z = Math.sin(t * 0.35) * 0.04;
      hairGroup.rotation.x = Math.sin(t * 1.1) * 0.015;
      hairGroup.rotation.z = Math.sin(t * 0.8) * 0.012;
      return;
    }
    const w = t * 4.2;
    const s = Math.sin(w);
    legs[0].rotation.x = s * 0.42;
    legs[1].rotation.x = -s * 0.42;
    knees[0].rotation.x = Math.max(0, -Math.cos(w)) * 0.55;
    knees[1].rotation.x = Math.max(0, Math.cos(w)) * 0.55;
    hips.position.y = HIP_Y + Math.abs(Math.cos(w)) * 0.018;
    hips.rotation.y = s * 0.06;
    torso.rotation.y = -s * 0.08;
    leftArm.shoulder.rotation.x = -s * 0.5;
    leftArm.elbow.rotation.x = -0.15 - Math.max(0, s) * 0.25;
    rightArm.shoulder.rotation.x = 0.15 + s * 0.06; // the matcha stays steady
    rightArm.elbow.rotation.x = -1.35;
    head.rotation.y = s * 0.04;
    head.rotation.x = Math.sin(w * 2) * 0.015;
    hairGroup.rotation.x = Math.sin(w * 2 + 0.6) * 0.03;
    hairGroup.rotation.z = -s * 0.025;
  };
  update(0);

  return { root, update };
}
