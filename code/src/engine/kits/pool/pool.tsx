// ENGINE kit "pool": billiard halls for "Ang Batang Nasa Kahon" (Efren "Bata" Reyes).
//   Hero:  PoolTable (green felt, wood rails, 6 pockets, balls that roll / sink) + Cue + softdrink Crates (the kid stands on them).
//   Sets:  Hall (Manila pool hall: wood walls, tiles, LUCKY 13 sign, cue rack, pendant lamps, window night/day),
//          a Houston variant (brick wall, neon banner, bracket board), Arena (1999 world final: dark hall, spotlight, TV camera, banner).
//   Props: BracketBoard (name card that can change), Trophy, TvCamera, PendantLamp. Audience comes from the salt kit.
// Sizes in metres for the short-legged cast (adult hip ~0.43 m, head top ~1.35 m): table top at TH = 0.46.
import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
export type V3 = [number, number, number];
export const INK = '#241726';
const FONT = '"Archivo Black", Impact, "Arial Black", sans-serif';
export const TH = 0.46;                       // felt height
export const TW = 1.6, TD = 0.86;             // felt size (x, z)
export const BALL = 0.028;

const MC = new Map<string, THREE.Material>();
const mat = (k: string, f: () => THREE.Material) => { let m = MC.get(k); if (!m) { m = f(); MC.set(k, m); } return m; };
const toon = (k: string, o: THREE.MeshToonMaterialParameters) => mat(k, () => lookToon({side: THREE.DoubleSide, ...o}));
const basic = (k: string, o: THREE.MeshBasicMaterialParameters) => mat(k, () => new THREE.MeshBasicMaterial({side: THREE.DoubleSide, ...o}));
const col = (c: string) => toon('c' + c, {color: c});
const G = {box: new THREE.BoxGeometry(1, 1, 1), cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 18), plane: new THREE.PlaneGeometry(1, 1), sph: new THREE.SphereGeometry(0.5, 18, 14), circ: new THREE.CircleGeometry(0.5, 28)};
const Box: React.FC<{p: V3; s: V3; m: THREE.Material; r?: V3; shadow?: boolean}> = ({p, s, m, r, shadow}) => <mesh geometry={G.box} material={m} position={p} scale={s} rotation={r ?? [0, 0, 0]} castShadow={shadow} receiveShadow />;
const Cyl: React.FC<{p: V3; r: number; h: number; m: THREE.Material; rot?: V3}> = ({p, r, h, m, rot}) => <mesh geometry={G.cyl} material={m} position={p} scale={[r * 2, h, r * 2]} rotation={rot ?? [0, 0, 0]} castShadow receiveShadow />;
export const Pole: React.FC<{a: V3; b: V3; r: number; m: THREE.Material}> = ({a, b, r, m}) => {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length(); if (L < 1e-4) return null;
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return <mesh geometry={G.cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={[r * 2, L, r * 2]} castShadow />;
};

// ---------- textures ----------
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')!] as const; };
const tex = (c: HTMLCanvasElement, aniso = 8) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t; };
const memo = new Map<string, THREE.Texture>();
const once = (k: string, f: () => THREE.Texture) => { let t = memo.get(k); if (!t) { t = f(); memo.set(k, t); } return t; };
const R = (s: number) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
const fit = (g: CanvasRenderingContext2D, t: string, x: number, y: number, max: number, fs: number) => { g.font = `900 ${fs}px ${FONT}`; while (g.measureText(t).width > max && fs > 10) { fs -= 2; g.font = `900 ${fs}px ${FONT}`; } g.fillText(t, x, y); };
const rep = (t: THREE.Texture, x: number, y: number) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(x, y); c.needsUpdate = true; return c; };
export const planksTex = (base = '#8a5a32') => once('pl' + base, () => { const [c, g] = cv(256, 256), rnd = R(3); g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 8; i++) { const x = i * 32; g.fillStyle = `rgba(0,0,0,${0.05 + rnd() * 0.1})`; g.fillRect(x, 0, 32, 256); g.fillStyle = 'rgba(36,23,38,.55)'; g.fillRect(x, 0, 3, 256);
    for (let k = 0; k < 3; k++) { g.strokeStyle = 'rgba(36,23,38,.18)'; g.lineWidth = 2; g.beginPath(); const y = rnd() * 256; g.moveTo(x + 6, y); g.quadraticCurveTo(x + 16, y + 20, x + 26, y + 4); g.stroke(); } }
  return tex(c, 4); });
export const tilesTex = (a = '#e8d8b0', b = '#9a3a2a') => once('tl' + a + b, () => { const [c, g] = cv(256, 256); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = (i + j) % 2 ? a : b; g.fillRect(i * 32, j * 32, 32, 32); }
  g.strokeStyle = 'rgba(36,23,38,.25)'; g.lineWidth = 2; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, 256); g.moveTo(0, i * 32); g.lineTo(256, i * 32); g.stroke(); } return tex(c, 4); });
export const brickTex = () => once('brick', () => { const [c, g] = cv(256, 256), rnd = R(9); g.fillStyle = '#5a2a22'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 16; y++) for (let x = -1; x < 5; x++) { const ox = (y % 2) * 32; g.fillStyle = ['#a8443a', '#9a3a30', '#b2503e', '#8f3a2e'][Math.floor(rnd() * 4)]; g.fillRect(x * 64 + ox + 3, y * 16 + 2, 58, 12); } return tex(c, 4); });
const feltTex = () => once('felt', () => { const [c, g] = cv(256, 128), rnd = R(5); g.fillStyle = '#1f7a4a'; g.fillRect(0, 0, 256, 128);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd() > 0.5 ? '255,255,255' : '0,0,0'},.04)`; g.fillRect(rnd() * 256, rnd() * 128, 2, 2); }
  g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.arc(64, 64, 3, 0, 7); g.fill(); g.beginPath(); g.arc(192, 64, 3, 0, 7); g.fill(); return tex(c, 4); });
export const signTex = (a: string, b: string, bg = '#1e1a2c', fg = '#f2b234', fg2 = '#ffffff') => once('sg' + a + b + bg, () => { const [c, g] = cv(1024, 360);
  g.fillStyle = bg; g.beginPath(); g.roundRect(10, 10, 1004, 340, 30); g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = fg; g.lineWidth = 8; g.beginPath(); g.roundRect(34, 34, 956, 292, 20); g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = fg; fit(g, a, 512, b ? 140 : 180, 900, 150); if (b) { g.fillStyle = fg2; fit(g, b, 512, 268, 860, 70); } return tex(c); });
const crateTex = () => once('crate', () => { const [c, g] = cv(256, 160); g.fillStyle = '#c8322a'; g.fillRect(0, 0, 256, 160);
  g.fillStyle = 'rgba(0,0,0,.25)'; for (const y of [0, 52, 104]) g.fillRect(0, y, 256, 6); g.fillStyle = '#fbf3e0'; g.beginPath(); g.roundRect(48, 56, 160, 46, 10); g.fill();
  g.fillStyle = '#c8322a'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, 'SOFTDRINKS', 128, 80, 140, 30); g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(4, 4, 248, 152); return tex(c); });
/** tournament bracket board: rows of names, the highlighted one on top */
export const bracketTex = (name: string, win: boolean) => once('br' + name + win, () => { const [c, g] = cv(560, 720), rnd = R(17);
  g.fillStyle = '#f4f1ea'; g.beginPath(); g.roundRect(8, 8, 544, 704, 24); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, '9-BALL OPEN', 280, 60, 480, 48); g.fillRect(40, 96, 480, 5);
  const others = ['J. SMITH', 'B. COLE', 'R. DAVIS', 'T. MILLER', 'K. JONES', 'D. WHITE'];
  g.textAlign = 'left'; for (let i = 0; i < 6; i++) { const y = 300 + i * 62; g.fillStyle = 'rgba(36,23,38,.75)'; g.font = `900 32px ${FONT}`; g.fillText(others[i], 70, y);
    if (rnd() > 0.2) { g.strokeStyle = '#c8432a'; g.lineWidth = 6; g.beginPath(); g.moveTo(60, y); g.lineTo(60 + g.measureText(others[i]).width + 20, y); g.stroke(); } }
  g.fillStyle = win ? '#f2b234' : '#e8dcc0'; g.beginPath(); g.roundRect(40, 140, 480, 110, 18); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.fillStyle = INK; g.textAlign = 'center'; fit(g, (win ? '★ ' : '') + name, 280, 196, 440, 54); return tex(c); });
/** "THE MAGICIAN" newspaper-style card */
export const magicTex = () => once('magic', () => { const [c, g] = cv(640, 420); g.fillStyle = '#1e1a2c'; g.beginPath(); g.roundRect(8, 8, 624, 404, 28); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = '#f2b234'; g.lineWidth = 6; g.beginPath(); g.roundRect(30, 30, 580, 360, 18); g.stroke();
  for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; g.fillStyle = '#f2b234'; g.beginPath(); g.arc(320 + Math.cos(a) * 250, 210 + Math.sin(a) * 150, 5, 0, 7); g.fill(); }
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, 'THE', 320, 130, 300, 70); g.fillStyle = '#f2b234'; fit(g, 'MAGICIAN', 320, 240, 520, 120); return tex(c); });
const glowTex = (c: string) => once('gw' + c, () => { const [cc, g] = cv(128, 128), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, `rgba(${c},1)`); gr.addColorStop(0.4, `rgba(${c},.4)`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return tex(cc); });
export const Glow: React.FC<{p: V3; s: number; c?: string; op?: number}> = ({p, s, c = '255,236,190', op = 1}) => {
  if (op <= 0.01) return null; const o = Math.round(op * 20) / 20;
  const m = mat('pglow' + c + o, () => new THREE.SpriteMaterial({map: glowTex(c), transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false})) as THREE.SpriteMaterial;
  return <sprite material={m} position={p} scale={[s, s, 1]} />;
};

// =====================================================================================================================
// HERO: pool table. p = centre on the floor, balls in TABLE-LOCAL x/z (felt centre = 0,0), y offset (sinking into a pocket).
// =====================================================================================================================
export type BallS = {x: number; z: number; c: string; stripe?: boolean; y?: number};
export const POCKETS: [number, number][] = [[-TW / 2, -TD / 2], [0, -TD / 2 - 0.01], [TW / 2, -TD / 2], [-TW / 2, TD / 2], [0, TD / 2 + 0.01], [TW / 2, TD / 2]];
export const PoolTable: React.FC<{p: V3; ry?: number; balls?: BallS[]; felt?: string}> = ({p, ry = 0, balls = []}) => {
  const wood = col('#6b3a1e'), woodD = col('#4a2412'), felt = toon('feltM', {map: feltTex()});
  return (<group position={p} rotation={[0, ry, 0]}>
    <mesh geometry={G.plane} material={felt} position={[0, TH, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[TW, TD, 1]} receiveShadow />
    <Box p={[0, TH - 0.075, 0]} s={[TW + 0.04, 0.12, TD + 0.04]} m={woodD} shadow />
    {/* cushions + rails */}
    {[-1, 1].map((s) => <Box key={'z' + s} p={[0, TH + 0.02, s * (TD / 2 + 0.055)]} s={[TW + 0.2, 0.05, 0.11]} m={wood} shadow />)}
    {[-1, 1].map((s) => <Box key={'x' + s} p={[s * (TW / 2 + 0.055), TH + 0.02, 0]} s={[0.11, 0.05, TD]} m={wood} shadow />)}
    {[-1, 1].map((s) => <Box key={'cz' + s} p={[0, TH + 0.012, s * (TD / 2 + 0.008)]} s={[TW - 0.1, 0.03, 0.018]} m={col('#176a3e')} />)}
    {[-1, 1].map((s) => <Box key={'cx' + s} p={[s * (TW / 2 + 0.008), TH + 0.012, 0]} s={[0.018, 0.03, TD - 0.1]} m={col('#176a3e')} />)}
    {/* diamonds */}
    {[-0.6, -0.4, -0.2, 0.2, 0.4, 0.6].map((u) => [-1, 1].map((s) => <mesh key={u + ':' + s} geometry={G.circ} material={col('#f4ead6')} position={[u * TW, TH + 0.046, s * (TD / 2 + 0.07)]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.016, 0.016, 1]} />))}
    {/* pockets */}
    {POCKETS.map(([x, z], i) => <mesh key={i} geometry={G.circ} material={col('#141018')} position={[x, TH + 0.008, z]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.085, 0.085, 1]} />)}
    {/* legs */}
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sz], i) => <Cyl key={i} p={[sx * (TW / 2 - 0.08), (TH - 0.12) / 2, sz * (TD / 2 - 0.08)]} r={0.05} h={TH - 0.12} m={woodD} />)}
    {/* balls */}
    {balls.map((b, i) => <group key={i} position={[b.x, TH + BALL + (b.y ?? 0), b.z]}>
      <mesh geometry={G.sph} material={col(b.c)} scale={[BALL * 2, BALL * 2, BALL * 2]} castShadow />
      {b.stripe && <mesh geometry={G.sph} material={col('#f8f4ea')} scale={[BALL * 2.02, BALL * 0.9, BALL * 2.02]} />}
    </group>)}
  </group>);
};
/** a rack of 9 balls (diamond) with its apex at (x, z), pointing -x */
export const rack9 = (x: number, z: number): BallS[] => {
  const C = ['#f2c234', '#2a5f9a', '#c8432a', '#6a3a8a', '#e07a2a', '#2f8a4a', '#7a2a22', '#141018', '#f2c234'];
  const pos: [number, number][] = [[0, 0], [1, -0.5], [1, 0.5], [2, -1], [2, 0], [2, 1], [3, -0.5], [3, 0.5], [4, 0]];
  return pos.map(([r, k], i) => ({x: x + r * BALL * 1.75, z: z + k * BALL * 2.02, c: C[i], stripe: i === 8}));
};
/** cue stick from the butt (a) to the tip (b) */
export const Cue: React.FC<{a: V3; b: V3}> = ({a, b}) => {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], m: V3 = [a[0] + d[0] * 0.35, a[1] + d[1] * 0.35, a[2] + d[2] * 0.35], t: V3 = [b[0] - d[0] * 0.03, b[1] - d[1] * 0.03, b[2] - d[2] * 0.03];
  return (<group><Pole a={a} b={m} r={0.012} m={col('#3a1e12')} /><Pole a={m} b={t} r={0.008} m={col('#e2c27a')} /><Pole a={t} b={b} r={0.007} m={col('#2a5f9a')} /></group>);
};
/** a stack of n softdrink crates at p (bottom). returns nothing; height of one crate = CRATE_H */
export const CRATE_H = 0.2;
export const Crates: React.FC<{p: V3; n?: number; ry?: number}> = ({p, n = 1, ry = 0}) => {
  const m = toon('crateM', {map: crateTex()});
  return (<group position={p} rotation={[0, ry, 0]}>{Array.from({length: n}, (_, i) => <group key={i} position={[0, i * CRATE_H, 0]} rotation={[0, (i % 2) * 0.12, 0]}>
    <Box p={[0, CRATE_H / 2, 0]} s={[0.36, CRATE_H, 0.27]} m={m} shadow />
    {[-0.09, 0, 0.09].map((x) => [-0.06, 0.06].map((z) => <Cyl key={x + ':' + z} p={[x, CRATE_H + 0.006, z]} r={0.022} h={0.01} m={col('#5a2a22')} />))}
  </group>)}</group>);
};
export const PendantLamp: React.FC<{p: V3; on?: number; c?: string}> = ({p, on = 1, c = '#2f6f73'}) => (<group position={p}>
  <Pole a={[0, 0.9, 0]} b={[0, 0.1, 0]} r={0.008} m={col('#26242c')} />
  <mesh position={[0, 0.05, 0]} material={col(c)} castShadow><coneGeometry args={[0.22, 0.14, 18, 1, true]} /></mesh>
  <mesh geometry={G.circ} material={basic('bulb' + on, {color: on > 0.5 ? '#fff4d6' : '#5a5650', toneMapped: false})} position={[0, -0.02, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[0.36, 0.36, 1]} />
  <Glow p={[0, -0.06, 0]} s={0.9} op={0.6 * on} />
</group>);
/** wall cue rack with 5 cues */
export const CueRack: React.FC<{p: V3}> = ({p}) => (<group position={p}>
  <Box p={[0, 0.0, 0]} s={[0.6, 0.06, 0.06]} m={col('#4a2412')} /><Box p={[0, 0.9, 0]} s={[0.6, 0.06, 0.06]} m={col('#4a2412')} />
  {[-0.22, -0.11, 0, 0.11, 0.22].map((x) => <Pole key={x} a={[x, -0.05, 0.03]} b={[x, 1.05, 0.03]} r={0.01} m={col('#e2c27a')} />)}
</group>);
export const Trophy: React.FC<{p: V3; k?: number}> = ({p, k = 1}) => k <= 0.01 ? null : (<group position={p} scale={[k, k, k]}>
  <Box p={[0, 0.04, 0]} s={[0.16, 0.08, 0.16]} m={col('#3a2418')} /><Cyl p={[0, 0.12, 0]} r={0.02} h={0.08} m={col('#f2b234')} />
  <mesh position={[0, 0.22, 0]} material={col('#f2b234')} castShadow><cylinderGeometry args={[0.09, 0.04, 0.14, 18]} /></mesh>
  {[-1, 1].map((s) => <mesh key={s} position={[s * 0.1, 0.23, 0]} rotation={[0, 0, Math.PI / 2]} material={col('#e0a020')}><torusGeometry args={[0.035, 0.008, 6, 16]} /></mesh>)}
  <Glow p={[0, 0.24, 0.05]} s={0.5} c="255,220,120" op={0.5} />
</group>);
export const TvCamera: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  {[0, 2.1, 4.2].map((a, i) => <Pole key={i} a={[0, 0.7, 0]} b={[Math.cos(a) * 0.3, 0, Math.sin(a) * 0.3]} r={0.015} m={col('#26242c')} />)}
  <Box p={[0, 0.85, 0]} s={[0.22, 0.2, 0.42]} m={col('#3a3a46')} shadow /><Cyl p={[0, 0.85, 0.27]} r={0.07} h={0.14} m={col('#141018')} rot={[Math.PI / 2, 0, 0]} />
  <mesh geometry={G.circ} material={basic('tvred', {color: '#ff3a2a', toneMapped: false})} position={[0.08, 0.97, 0.15]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.03, 0.03, 1]} />
</group>);
/** a board on the wall with a camera-independent card (bracket / sign). p = centre, facing +z */
export const WallCard: React.FC<{p: V3; w: number; h: number; t: THREE.Texture; ry?: number; k?: number; glow?: boolean}> = ({p, w, h, t, ry = 0, k = 1, glow}) => k <= 0.01 ? null :
  <mesh geometry={G.plane} material={glow ? basic('wcb' + t.uuid, {map: t, toneMapped: false}) : toon('wc' + t.uuid, {map: t})} position={p} rotation={[0, ry, 0]} scale={[w * k, h * k, 1]} />;

// =====================================================================================================================
// SETS. Hall at p (centre of the room floor): x -3.2..3.2, z -2.6..2.6 (front open to +z), walls 2.4 m.
// =====================================================================================================================
export const HALL = {x: 3.2, z: 2.6, h: 2.4};
export const Hall: React.FC<{p: V3; night: number; brick?: boolean; win?: string}> = ({p, night, brick, win}) => {
  const wallM = brick ? toon('hallBrick', {map: rep(brickTex(), 3, 1.2)}) : toon('hallWood', {map: rep(planksTex('#8a5a32'), 4, 1)});
  const sideM = brick ? toon('hallBrickS', {map: rep(brickTex(), 2.6, 1.2)}) : toon('hallWoodS', {map: rep(planksTex('#7a4a28'), 3, 1)});
  const floor = toon('hallFloor' + (brick ? 'b' : 'w'), {map: rep(brick ? tilesTex('#d8d0c0', '#2c3449') : tilesTex(), 8, 6)});
  const H = HALL;
  return (<group position={p}>
    <mesh geometry={G.plane} material={floor} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} scale={[H.x * 2, H.z * 2, 1]} receiveShadow />
    <mesh geometry={G.plane} material={col('#2a2430')} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 0]} scale={[60, 60, 1]} />
    {/* back wall with a window */}
    <Box p={[-1.8, H.h / 2, -H.z]} s={[2.8, H.h, 0.1]} m={wallM} /><Box p={[1.8, H.h / 2, -H.z]} s={[2.8, H.h, 0.1]} m={wallM} />
    <Box p={[0, 0.5, -H.z]} s={[0.8, 1.0, 0.1]} m={wallM} /><Box p={[0, 2.1, -H.z]} s={[0.8, 0.6, 0.1]} m={wallM} />
    <mesh geometry={G.plane} material={basic('hwin' + (win ?? night), {color: win ?? (night > 0.5 ? '#1b2550' : '#bcd8f0'), toneMapped: false})} position={[0, 1.4, -H.z - 0.3]} scale={[1.4, 1.2, 1]} />
    {[[-0.4, 1.4, 0.05, 0.8], [0.4, 1.4, 0.05, 0.8], [0, 1.0, 0.85, 0.05], [0, 1.8, 0.85, 0.05], [0, 1.4, 0.05, 0.8]].map(([x, y, w, h], i) => <Box key={i} p={[x, y, -H.z + 0.04]} s={[w, h, 0.06]} m={col('#3a2418')} />)}
    {/* side walls + ceiling */}
    <Box p={[-H.x, H.h / 2, 0]} s={[0.1, H.h, H.z * 2]} m={sideM} /><Box p={[H.x, H.h / 2, 0]} s={[0.1, H.h, H.z * 2]} m={sideM} />
    <Box p={[0, H.h + 0.05, 0]} s={[H.x * 2 + 0.2, 0.1, H.z * 2]} m={col('#2a1e18')} />
    {/* skirting */}
    <Box p={[0, 0.06, -H.z + 0.06]} s={[H.x * 2, 0.12, 0.04]} m={col('#3a2418')} />
  </group>);
};
/** 1999 arena: dark floor, a raised spotlight pool, banner behind, audience in front (from the salt kit) */
export const Arena: React.FC<{p: V3; f: number; banner: THREE.Texture}> = ({p, f, banner}) => (<group position={p}>
  <mesh geometry={G.plane} material={col('#141a2c')} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} scale={[40, 40, 1]} receiveShadow />
  <mesh geometry={G.circ} material={col('#2c3a5a')} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} scale={[4.2, 3.2, 1]} receiveShadow />
  <mesh geometry={G.plane} material={basic('arenaB' + banner.uuid, {map: banner, toneMapped: false})} position={[0, 2.0, -3.0]} scale={[5.4, 1.9, 1]} />
  <Box p={[0, 2.0, -3.05]} s={[5.8, 2.3, 0.06]} m={col('#0c1020')} />
  <Box p={[0, 3.2, 0]} s={[1.9, 0.08, 1.2]} m={col('#26242c')} />
  <Glow p={[0, 3.0, 0]} s={3.4} op={0.35 + 0.03 * Math.sin(f * 0.07)} />
</group>);
