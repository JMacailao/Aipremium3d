// ENGINE kit "salt": Kalinga mountain barrio + SALt lamp hero + a conference stage (for "Ilaw na Tubig-Alat").
//   Hero:     SaltLamp (clear reservoir with salt water level, frosted LED head that glows cool white, USB port) + Phone on a cable.
//   Props:    WorkTable, Glass (water, tilt), SaltJar, Stream (pour), WallClock card, story cards (idea, diagram, X-list).
//   Exterior: Mountains (layered ranges), Terraces (stepped rice paddies), Trail, KeroseneBottle.
//   Stage:    Stage (platform, banner backdrop, spotlights), Armchair, Audience silhouettes.
// Sizes in metres for the short-legged cast (adult head top ~1.35 m). Flat toon colours, dark ink #241726.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {Card} from '../barrio/barrio';
export type V3 = [number, number, number];
export const INK = '#241726';
const FONT = '"Archivo Black", Impact, "Arial Black", sans-serif';

// ---------- materials / geometry ----------
const MC = new Map<string, THREE.Material>();
const mat = (k: string, f: () => THREE.Material) => { let m = MC.get(k); if (!m) { m = f(); MC.set(k, m); } return m; };
const toon = (k: string, o: THREE.MeshToonMaterialParameters) => mat(k, () => lookToon({side: THREE.DoubleSide, ...o}));
const basic = (k: string, o: THREE.MeshBasicMaterialParameters) => mat(k, () => new THREE.MeshBasicMaterial({side: THREE.DoubleSide, ...o}));
const col = (c: string) => toon('c' + c, {color: c});
const G = {box: new THREE.BoxGeometry(1, 1, 1), cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 18), plane: new THREE.PlaneGeometry(1, 1), sph: new THREE.SphereGeometry(0.5, 16, 12), circ: new THREE.CircleGeometry(0.5, 32)};
const Box: React.FC<{p: V3; s: V3; m: THREE.Material; r?: V3; shadow?: boolean}> = ({p, s, m, r, shadow}) => <mesh geometry={G.box} material={m} position={p} scale={s} rotation={r ?? [0, 0, 0]} castShadow={shadow} receiveShadow />;
const Cyl: React.FC<{p: V3; r: number; h: number; m: THREE.Material; rot?: V3}> = ({p, r, h, m, rot}) => <mesh geometry={G.cyl} material={m} position={p} scale={[r * 2, h, r * 2]} rotation={rot ?? [0, 0, 0]} castShadow receiveShadow />;
const Pole: React.FC<{a: V3; b: V3; r: number; m: THREE.Material}> = ({a, b, r, m}) => {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return <mesh geometry={G.cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={[r * 2, L, r * 2]} />;
};

// ---------- canvas textures ----------
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')!] as const; };
const tex = (c: HTMLCanvasElement, aniso = 8) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t; };
const memo = new Map<string, THREE.Texture>();
const once = (k: string, f: () => THREE.Texture) => { let t = memo.get(k); if (!t) { t = f(); memo.set(k, t); } return t; };
const card = (g: CanvasRenderingContext2D, w: number, h: number, bg = '#fbf3e0') => { g.fillStyle = bg; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, 30); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); };
const fit = (g: CanvasRenderingContext2D, t: string, x: number, y: number, max: number, fs: number) => { g.font = `900 ${fs}px ${FONT}`; while (g.measureText(t).width > max && fs > 10) { fs -= 2; g.font = `900 ${fs}px ${FONT}`; } g.fillText(t, x, y); };
export const glowTex = (c = '235,245,255') => once('sg' + c, () => { const [cc, g] = cv(128, 128), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, `rgba(${c},1)`); gr.addColorStop(0.35, `rgba(${c},.45)`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return tex(cc); });
const Glow: React.FC<{p: V3; s: number; c?: string; op?: number}> = ({p, s, c = '235,245,255', op = 1}) => {
  if (op <= 0.01) return null; const o = Math.round(op * 20) / 20;
  const m = mat('sglow' + c + o, () => new THREE.SpriteMaterial({map: glowTex(c), transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false})) as THREE.SpriteMaterial;
  return <sprite material={m} position={p} scale={[s, s, 1]} />;
};
/** idea thought bubble: glass of water + salt = light bulb */
export const ideaTex = () => once('idea', () => { const [c, g] = cv(640, 420); g.lineJoin = g.lineCap = 'round';
  g.fillStyle = '#fbf3e0'; g.beginPath(); g.ellipse(320, 200, 300, 180, 0, 0, 7); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  // glass
  g.beginPath(); g.moveTo(90, 120); g.lineTo(110, 290); g.lineTo(190, 290); g.lineTo(210, 120); g.closePath(); g.fillStyle = '#e8f4fa'; g.fill(); g.lineWidth = 9; g.stroke();
  g.beginPath(); g.moveTo(98, 180); g.lineTo(110, 290); g.lineTo(190, 290); g.lineTo(202, 180); g.closePath(); g.fillStyle = '#7fc4e8'; g.fill(); g.stroke();
  g.fillStyle = INK; g.font = `900 70px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('+', 250, 210);
  // salt pile
  g.beginPath(); g.moveTo(290, 285); g.quadraticCurveTo(345, 170, 400, 285); g.closePath(); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 9; g.stroke();
  for (let i = 0; i < 9; i++) { g.fillStyle = '#c8d4dc'; g.fillRect(310 + (i * 37) % 80, 240 + (i * 23) % 36, 8, 8); }
  g.fillStyle = INK; g.fillText('=', 448, 210);
  // bulb
  g.beginPath(); g.arc(545, 180, 55, Math.PI * 0.8, Math.PI * 2.2); g.lineTo(565, 262); g.lineTo(525, 262); g.closePath(); g.fillStyle = '#ffe680'; g.fill(); g.lineWidth = 9; g.stroke();
  g.fillStyle = '#8f969e'; g.fillRect(522, 262, 46, 26); g.strokeRect(522, 262, 46, 26);
  g.strokeStyle = '#f2b234'; g.lineWidth = 8; for (const a of [-2.4, -1.57, -0.7]) { g.beginPath(); g.moveTo(545 + Math.cos(a) * 75, 180 + Math.sin(a) * 75); g.lineTo(545 + Math.cos(a) * 100, 180 + Math.sin(a) * 100); g.stroke(); }
  return tex(c); });
/** cut-away of the lamp: metal plate in salt water -> current -> LED. step 0..3 reveals arrows / labels */
export const howTex = (step: number) => once('how' + step, () => { const [c, g] = cv(560, 640); g.lineJoin = g.lineCap = 'round'; card(g, 560, 640);
  g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, 'SA LOOB NG LAMPARA', 280, 58, 500, 40);
  // LED head
  g.beginPath(); g.roundRect(170, 100, 220, 90, 20); g.fillStyle = step >= 3 ? '#f4fbff' : '#dfe6ea'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  if (step >= 3) { g.strokeStyle = '#f2b234'; g.lineWidth = 8; for (const x of [150, 280, 410]) { g.beginPath(); g.moveTo(x + (x - 280) * 0.2, 96); g.lineTo(x + (x - 280) * 0.35, 74); g.stroke(); } }
  // tank
  g.beginPath(); g.roundRect(130, 220, 300, 330, 18); g.fillStyle = '#e8f4fa'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.roundRect(136, 300, 288, 244, 14); g.fillStyle = '#7fc4e8'; g.fill();
  for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.arc(160 + (i * 53) % 250, 330 + (i * 71) % 190, 5, 0, 7); g.fill(); }
  // metal plate (anode) + other electrode
  g.fillStyle = '#9aa2ac'; g.fillRect(185, 250, 46, 270); g.strokeStyle = INK; g.lineWidth = 7; g.strokeRect(185, 250, 46, 270);
  g.fillStyle = '#4a4a58'; g.fillRect(330, 250, 46, 270); g.strokeRect(330, 250, 46, 270);
  g.font = `900 34px ${FONT}`; g.fillStyle = INK; g.fillText('METAL', 208, 226);
  if (step >= 1) { // salt water = the road / bridge
    g.strokeStyle = '#d0532f'; g.lineWidth = 9; g.setLineDash([18, 14]); g.beginPath(); g.moveTo(236, 470); g.bezierCurveTo(270, 500, 300, 500, 326, 470); g.stroke(); g.setLineDash([]);
    g.beginPath(); g.moveTo(312, 462); g.lineTo(328, 470); g.lineTo(314, 484); g.stroke();
    g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(170, 560, 220, 56, 14); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
    g.fillStyle = '#2a5f9a'; fit(g, 'TUBIG-ALAT = TULAY', 280, 588, 200, 26); }
  if (step >= 2) { // wires up to the LED
    g.strokeStyle = '#d0532f'; g.lineWidth = 9; for (const x of [208, 353]) { g.beginPath(); g.moveTo(x, 250); g.lineTo(x, 200); g.lineTo(x < 280 ? 230 : 330, 190); g.stroke(); } }
  return tex(c); });
/** "Walang gaas / usok / sunog" list with red X marks (n = lines shown) */
export const noTex = (n: number) => once('no' + n, () => { const [c, g] = cv(560, 460); g.lineJoin = g.lineCap = 'round'; card(g, 560, 460);
  const L = ['GAAS', 'USOK', 'SUNOG']; g.textAlign = 'left'; g.textBaseline = 'middle';
  L.forEach((t, i) => { const y = 100 + i * 130; g.fillStyle = i < n ? INK : 'rgba(36,23,38,.15)'; fit(g, 'WALANG ' + t, 50, y, 360, 56);
    if (i < n) { g.strokeStyle = '#c8432a'; g.lineWidth = 16; g.beginPath(); g.moveTo(440, y - 36); g.lineTo(510, y + 36); g.moveTo(510, y - 36); g.lineTo(440, y + 36); g.stroke(); } });
  return tex(c); });
/** wall clock + label: hours elapsed */
export const clockTex = (label: string, hand: number) => once('ck' + label + Math.round(hand * 24), () => { const [c, g] = cv(400, 520); g.lineJoin = g.lineCap = 'round';
  g.fillStyle = '#fbf3e0'; g.beginPath(); g.arc(200, 200, 180, 0, 7); g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.lineWidth = i % 3 ? 6 : 12; g.beginPath(); g.moveTo(200 + Math.sin(a) * 150, 200 - Math.cos(a) * 150); g.lineTo(200 + Math.sin(a) * 168, 200 - Math.cos(a) * 168); g.stroke(); }
  const h = hand * Math.PI * 2, m = hand * 12 * Math.PI * 2;
  g.lineWidth = 16; g.beginPath(); g.moveTo(200, 200); g.lineTo(200 + Math.sin(h) * 90, 200 - Math.cos(h) * 90); g.stroke();
  g.lineWidth = 10; g.strokeStyle = '#c8432a'; g.beginPath(); g.moveTo(200, 200); g.lineTo(200 + Math.sin(m) * 140, 200 - Math.cos(m) * 140); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(200, 200, 14, 0, 7); g.fill();
  if (label) { g.fillStyle = '#c8432a'; g.beginPath(); g.roundRect(30, 405, 340, 100, 20); g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, label, 200, 456, 300, 64); }
  return tex(c); });
/** phone screen: battery charging (k 0..1) */
export const phoneTex = (k: number) => once('ph' + Math.round(k * 10), () => { const [c, g] = cv(200, 380);
  g.fillStyle = '#26242c'; g.beginPath(); g.roundRect(4, 4, 192, 372, 28); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#1b2a5c'; g.fillRect(18, 34, 164, 312);
  g.strokeStyle = '#ffffff'; g.lineWidth = 8; g.strokeRect(60, 110, 80, 150); g.fillStyle = '#ffffff'; g.fillRect(84, 96, 32, 14);
  const n = Math.max(1, Math.round(k * 5)); g.fillStyle = '#5fd36a'; for (let i = 0; i < n; i++) g.fillRect(68, 240 - i * 27, 64, 20);
  g.fillStyle = '#f2b234'; g.beginPath(); g.moveTo(108, 140); g.lineTo(86, 190); g.lineTo(102, 190); g.lineTo(92, 232); g.lineTo(118, 176); g.lineTo(102, 176); g.closePath(); g.fill();
  return tex(c); });
/** stage backdrop banner */
export const bannerTex = () => once('banner', () => { const [c, g] = cv(1600, 640);
  const gr = g.createLinearGradient(0, 0, 0, 640); gr.addColorStop(0, '#1d3f78'); gr.addColorStop(1, '#2a5f9a'); g.fillStyle = gr; g.fillRect(0, 0, 1600, 640);
  g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 6; for (let i = -4; i < 20; i++) { g.beginPath(); g.moveTo(i * 120, 640); g.lineTo(i * 120 + 400, 0); g.stroke(); }
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, 'APEC CEO SUMMIT', 800, 230, 1300, 150);
  g.fillStyle = '#f2b234'; fit(g, 'MAYNILA · 2015', 800, 420, 1000, 120);
  return tex(c); });
const terraceTex = () => once('terr', () => { const [c, g] = cv(256, 64); g.fillStyle = '#6fa83c'; g.fillRect(0, 0, 256, 64);
  for (let i = 0; i < 40; i++) { g.strokeStyle = i % 2 ? '#5d9432' : '#82bb48'; g.lineWidth = 3; const x = (i * 37) % 256; g.beginPath(); g.moveTo(x, 64); g.lineTo(x + 4, 30 + (i * 13) % 20); g.stroke(); }
  g.fillStyle = '#4c7a2a'; g.fillRect(0, 0, 256, 6); return tex(c, 4); });

// =====================================================================================================================
// HERO: the SALt lamp. Base centre p (bottom). water 0..1 = reservoir level, on 0..1 = LED light, k = pop scale.
// ~0.34 m tall so it reads next to the short cast. USB port faces +z (front), rotated by ry.
// =====================================================================================================================
export const SALT = {w: 0.2, d: 0.14, tank: 0.16, neck: 0.04, head: 0.12};
export const SaltLamp: React.FC<{p: V3; water: number; on: number; ry?: number; k?: number; f?: number}> = ({p, water, on, ry = 0, k = 1, f = 0}) => {
  if (k <= 0.01) return null;
  const S = SALT, body = col('#f4f1ea'), trim = col('#2f6f73'), lvl = Math.max(0.001, Math.min(1, water)) * (S.tank - 0.03);
  const fl = 1 + 0.03 * Math.sin(f * 0.5);
  const ledCol = new THREE.Color('#7f8a92').lerp(new THREE.Color('#ffffff'), on).getHexString();
  const led = basic('led' + ledCol, {color: '#' + ledCol, toneMapped: on < 0.5});
  const glass = mat('sglass', () => lookToon({color: '#d8eef6', transparent: true, opacity: 0.4, side: THREE.DoubleSide}));
  const wat = mat('swater', () => lookToon({color: '#5fb0de', transparent: true, opacity: 0.85}));
  const yH = S.tank + S.neck;
  return (<group position={p} rotation={[0, ry, 0]} scale={[k, k, k]}>
    {/* base + tank (clear, teal trim) */}
    <Box p={[0, 0.012, 0]} s={[S.w + 0.02, 0.024, S.d + 0.02]} m={trim} shadow />
    <Box p={[0, 0.024 + S.tank / 2, 0]} s={[S.w, S.tank, S.d]} m={glass} />
    {water > 0.01 && <Box p={[0, 0.03 + lvl / 2, 0]} s={[S.w - 0.012, lvl, S.d - 0.012]} m={wat} />}
    {/* electrodes in the water */}
    <Box p={[-0.05, 0.024 + S.tank * 0.45, 0]} s={[0.022, S.tank * 0.8, S.d * 0.7]} m={col('#9aa2ac')} />
    <Box p={[0.05, 0.024 + S.tank * 0.45, 0]} s={[0.022, S.tank * 0.8, S.d * 0.7]} m={col('#4a4a58')} />
    {/* frame posts */}
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sz], i) => <Box key={i} p={[sx * S.w / 2, 0.024 + S.tank / 2, sz * S.d / 2]} s={[0.014, S.tank, 0.014]} m={trim} />)}
    {/* neck with fill cap + USB port */}
    <Box p={[0, 0.024 + S.tank + S.neck / 2, 0]} s={[S.w + 0.012, S.neck, S.d + 0.012]} m={body} shadow />
    <Box p={[0.045, 0.024 + S.tank + S.neck / 2, S.d / 2 + 0.008]} s={[0.034, 0.012, 0.004]} m={col('#26242c')} />
    <Cyl p={[-0.05, 0.024 + yH + 0.008, 0]} r={0.022} h={0.016} m={trim} />
    {/* LED head: frosted panel that glows */}
    <Box p={[0, 0.024 + yH + S.head / 2 + 0.01, 0]} s={[S.w * 0.86, S.head, S.d * 0.6]} m={led} />
    <Box p={[0, 0.024 + yH + S.head + 0.018, 0]} s={[S.w * 0.92, 0.02, S.d * 0.7]} m={trim} />
    <Pole a={[-S.w * 0.3, 0.024 + yH + S.head + 0.028, 0]} b={[0, 0.024 + yH + S.head + 0.09, 0]} r={0.006} m={col('#3a3a46')} />
    <Pole a={[S.w * 0.3, 0.024 + yH + S.head + 0.028, 0]} b={[0, 0.024 + yH + S.head + 0.09, 0]} r={0.006} m={col('#3a3a46')} />
    {on > 0.02 && <Glow p={[0, 0.024 + yH + S.head / 2, 0.02]} s={0.42 * on * fl} op={0.8 * on} />}
    {on > 0.02 && <Glow p={[0, 0.024 + yH + S.head / 2, 0.02]} s={1.1 * on * fl} op={0.18 * on} />}
  </group>);
};
/** top of the lamp's fill cap in world space (for the pour stream) */
export const lampInlet = (p: V3): V3 => [p[0] - 0.05, p[1] + 0.024 + SALT.tank + SALT.neck + 0.02, p[2]];
/** clear drinking glass. p = base centre, tilt (rad, toward +x), water 0..1 */
export const Glass: React.FC<{p: V3; tilt?: number; water?: number; salt?: number}> = ({p, tilt = 0, water = 0.7, salt = 0}) => {
  const glass = mat('gglass', () => lookToon({color: '#e4f4fa', transparent: true, opacity: 0.5, side: THREE.DoubleSide}));
  const wat = mat('gwater', () => lookToon({color: '#6fbce4', transparent: true, opacity: 0.85}));
  const h = 0.12, w = Math.max(0, Math.min(1, water));
  return (<group position={p} rotation={[0, 0, -tilt]}>
    <mesh position={[0, h / 2, 0]} material={glass} scale={[1, 1, 1]}><cylinderGeometry args={[0.042, 0.034, h, 18, 1, true]} /></mesh>
    <mesh geometry={G.circ} material={glass} position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.068, 0.068, 1]} />
    {w > 0.02 && <mesh position={[0, (h * w * 0.9) / 2 + 0.004, 0]} material={wat}><cylinderGeometry args={[0.034 + 0.008 * w, 0.033, h * w * 0.9, 18]} /></mesh>}
    {salt > 0.02 && <mesh geometry={G.sph} material={col('#ffffff')} position={[0, 0.012, 0]} scale={[0.04 * salt, 0.014 * salt, 0.04 * salt]} />}
    <mesh position={[0, h, 0]} rotation={[Math.PI / 2, 0, 0]} material={col('#9ad0e8')}><torusGeometry args={[0.042, 0.003, 6, 24]} /></mesh>
  </group>);
};
/** salt jar (garapon) with a spoon */
export const SaltJar: React.FC<{p: V3}> = ({p}) => (<group position={p}>
  <mesh position={[0, 0.055, 0]} material={mat('jarg', () => lookToon({color: '#e4f4fa', transparent: true, opacity: 0.55}))}><cylinderGeometry args={[0.04, 0.04, 0.11, 18]} /></mesh>
  <Cyl p={[0, 0.04, 0]} r={0.036} h={0.075} m={col('#ffffff')} />
  <Cyl p={[0, 0.118, 0]} r={0.043} h={0.016} m={col('#c8432a')} />
  <mesh geometry={G.box} material={col('#fbf3e0')} position={[0, 0.055, 0.041]} scale={[0.05, 0.035, 0.002]} />
</group>);
/** falling stream between two points (water or salt), k = 0..1 visibility */
export const Stream: React.FC<{a: V3; b: V3; k: number; salt?: boolean; f?: number}> = ({a, b, k, salt, f = 0}) => {
  if (k <= 0.02) return null;
  if (salt) return (<group>{Array.from({length: 10}, (_, i) => { const u = ((i / 10) + f * 0.07) % 1;
    return <mesh key={i} geometry={G.box} material={col('#ffffff')} position={[a[0] + (b[0] - a[0]) * u + 0.006 * Math.sin(i * 3), a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]} scale={[0.008, 0.008, 0.008]} />; })}</group>);
  const m = mat('stream', () => lookToon({color: '#7fc8ec', transparent: true, opacity: 0.85}));
  return <Pole a={a} b={b} r={0.007 * k} m={m} />;
};
/** phone lying on the table + USB cable to the lamp port (charge 0..1) */
export const Phone: React.FC<{p: V3; port: V3; charge: number}> = ({p, port, charge}) => {
  const geo = useMemo(() => { const m = new THREE.Vector3((p[0] + port[0]) / 2, Math.min(p[1], port[1]) - 0.01, (p[2] + port[2]) / 2 + 0.06);
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(...port), m, new THREE.Vector3(p[0], p[1] + 0.006, p[2] - 0.08)]), 20, 0.004, 6, false); }, [p.join(), port.join()]);
  return (<group>
    <mesh geometry={geo} material={col('#f4f1ea')} />
    <group position={[p[0], p[1] + 0.006, p[2]]} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh geometry={G.plane} material={basic('phone' + Math.round(charge * 10), {map: phoneTex(charge), toneMapped: false})} scale={[0.075, 0.142, 1]} />
    </group>
    <Box p={[p[0], p[1] + 0.002, p[2]]} s={[0.078, 0.006, 0.145]} m={col('#26242c')} />
  </group>);
};
/** plain bamboo work table, top at h */
export const WorkTable: React.FC<{p: V3; w?: number; d?: number; h?: number}> = ({p, w = 1.2, d = 0.6, h = 0.62}) => (<group position={p}>
  <Box p={[0, h - 0.025, 0]} s={[w, 0.05, d]} m={col('#9a6a3a')} shadow />
  <Box p={[0, h - 0.055, 0]} s={[w - 0.04, 0.02, d - 0.04]} m={col('#7a4a28')} />
  {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sz], i) => <Cyl key={i} p={[sx * (w / 2 - 0.06), (h - 0.05) / 2, sz * (d / 2 - 0.06)]} r={0.03} h={h - 0.05} m={col('#c9a45e')} />)}
  <Pole a={[-w / 2 + 0.06, 0.18, -d / 2 + 0.06]} b={[w / 2 - 0.06, 0.18, -d / 2 + 0.06]} r={0.02} m={col('#c9a45e')} />
</group>);
/** wall-mounted flat card (not camera-facing): p = centre, facing +z */
export const WallCard: React.FC<{p: V3; w: number; h: number; t: THREE.Texture; ry?: number; k?: number}> = ({p, w, h, t, ry = 0, k = 1}) => k <= 0.01 ? null :
  <mesh geometry={G.plane} material={toon('wc' + t.uuid, {map: t, alphaTest: 0.5})} position={p} rotation={[0, ry, 0]} scale={[w * k, h * k, 1]} />;
/** kerosene bottle (empty glass bottle with a cork) */
export const KeroseneBottle: React.FC<{p: V3; tilt?: number}> = ({p, tilt = 0}) => (<group position={p} rotation={[0, 0, tilt]}>
  <mesh position={[0, 0.08, 0]} material={mat('kbot', () => lookToon({color: '#b8d8c0', transparent: true, opacity: 0.7}))}><cylinderGeometry args={[0.04, 0.045, 0.16, 14]} /></mesh>
  <mesh position={[0, 0.19, 0]} material={mat('kbot', () => lookToon({color: '#b8d8c0', transparent: true, opacity: 0.7}))}><cylinderGeometry args={[0.014, 0.035, 0.06, 14]} /></mesh>
  <Cyl p={[0, 0.235, 0]} r={0.015} h={0.03} m={col('#a07040')} />
</group>);

// =====================================================================================================================
// EXTERIOR: Kalinga mountains + rice terraces + trail (around X0)
// =====================================================================================================================
/** layered mountain ranges behind the barrio (cones), night darkens them */
export const Mountains: React.FC<{at: V3; night: number}> = ({at, night}) => {
  const layers: [number, string, string, number][] = [[-30, '#4f8a4a', '#1e3050', 1.0], [-48, '#6f9e74', '#243a5e', 1.25], [-70, '#93b4a6', '#2d4670', 1.6]];
  return (<group position={at}>{layers.map(([z, cd, cn, s], li) => Array.from({length: 7}, (_, i) => {
    const x = (i - 3) * 14 * s + ((li * 7 + i * 13) % 9 - 4), h = (10 + ((i * 7 + li * 3) % 6) * 2.2) * s;
    return <mesh key={li + ':' + i} position={[x, h / 2 - 1, z - ((i * 5) % 7)]} material={col(night > 0.5 ? cn : cd)} rotation={[0, i * 0.7, 0]}><coneGeometry args={[9 * s, h, 6, 1]} /></mesh>; }))}
  </group>);
};
/** stepped rice terraces climbing away from the camera: steps of depth d and rise r, width w */
export const Terraces: React.FC<{p: V3; w: number; n?: number; d?: number; r?: number; ry?: number; night?: number}> = ({p, w, n = 6, d = 1.6, r = 0.55, ry = 0, night = 0}) => {
  const m = night > 0.5 ? col('#2f5a3a') : toon('terrM', {map: (() => { const t = terraceTex().clone(); t.wrapS = THREE.RepeatWrapping; t.repeat.set(w / 2, 1); t.needsUpdate = true; return t; })()});
  const top = col(night > 0.5 ? '#3a6a44' : '#86c050'), water = basic('tw' + night, {color: night > 0.5 ? '#3a4f80' : '#a8d8ea', toneMapped: false});
  return (<group position={p} rotation={[0, ry, 0]}>{Array.from({length: n}, (_, i) => (<group key={i}>
    <mesh geometry={G.box} material={m} position={[0, r * (i + 0.5), -i * d - d / 2]} scale={[w, r, d]} />
    <mesh geometry={G.plane} material={i % 2 ? water : top} position={[0, r * (i + 1) + 0.005, -i * d - d / 2]} rotation={[-Math.PI / 2, 0, 0]} scale={[w - 0.1, d - 0.15, 1]} />
  </group>))}</group>);
};
/** dirt trail: flat strip between points */
export const Trail: React.FC<{pts: V3[]; w?: number}> = ({pts, w = 1.1}) => (<group>{pts.slice(1).map((b, i) => { const a = pts[i], L = Math.hypot(b[0] - a[0], b[2] - a[2]);
  return <mesh key={i} geometry={G.plane} material={col('#b08a5a')} position={[(a[0] + b[0]) / 2, 0.007, (a[2] + b[2]) / 2]} rotation={[-Math.PI / 2, 0, Math.atan2(b[2] - a[2], b[0] - a[0]) * -1]} scale={[L + w * 0.5, w, 1]} />; })}</group>);

// =====================================================================================================================
// STAGE: conference stage around XS (platform top at 0, audience floor at -0.6)
// =====================================================================================================================
export const Armchair: React.FC<{p: V3; ry?: number; c?: string}> = ({p, ry = 0, c = '#f4ead6'}) => (<group position={p} rotation={[0, ry, 0]}>
  <Box p={[0, 0.2, 0]} s={[0.62, 0.2, 0.56]} m={col(c)} shadow />
  <Box p={[0, 0.48, -0.24]} s={[0.62, 0.56, 0.12]} m={col(c)} shadow />
  {[-1, 1].map((s) => <Box key={s} p={[s * 0.29, 0.36, 0]} s={[0.1, 0.24, 0.56]} m={col(c)} />)}
  <Box p={[0, 0.05, 0]} s={[0.56, 0.1, 0.5]} m={col('#3a3a46')} />
</group>);
export const Stage: React.FC<{p: V3; f: number}> = ({p, f}) => (<group position={p}>
  {/* hall floor + platform */}
  <mesh geometry={G.plane} material={col('#2c3449')} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.6, 4]} scale={[40, 30, 1]} />
  <Box p={[0, -0.3, 0]} s={[9, 0.6, 5]} m={col('#3d4a66')} shadow />
  <mesh geometry={G.plane} material={col('#5b7fb5')} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]} scale={[8.8, 4.8, 1]} receiveShadow />
  <Box p={[0, -0.3, 2.52]} s={[9.04, 0.6, 0.04]} m={col('#f2b234')} />
  {/* backdrop banner + side walls */}
  <mesh geometry={G.plane} material={basic('bannerM', {map: bannerTex(), toneMapped: false})} position={[0, 2.0, -2.45]} scale={[8, 3.2, 1]} />
  <Box p={[0, 2.0, -2.5]} s={[8.4, 3.6, 0.06]} m={col('#1a2a4a')} />
  <Box p={[-6, 2.5, -1]} s={[3, 6, 0.2]} m={col('#1a2238')} /><Box p={[6, 2.5, -1]} s={[3, 6, 0.2]} m={col('#1a2238')} />
  {/* low coffee table + water glasses */}
  <Box p={[0, 0.22, 0.25]} s={[0.9, 0.06, 0.5]} m={col('#f4ead6')} /><Cyl p={[0, 0.1, 0.25]} r={0.05} h={0.2} m={col('#3a3a46')} />
  {[-0.25, 0.25].map((x) => <Cyl key={x} p={[x, 0.3, 0.25]} r={0.03} h={0.1} m={col('#bfe3f2')} />)}
  {/* spotlights from above */}
  {[-2, 0, 2].map((x, i) => <Glow key={i} p={[x, 4.4, -1.6]} s={2.6} c="255,240,210" op={0.55 + 0.05 * Math.sin(f * 0.05 + i)} />)}
</group>);
/** audience heads as dark rounded silhouettes in rows (camera-facing cards are not needed: simple spheres + shoulders) */
export const Audience: React.FC<{p: V3; rows?: number; n?: number}> = ({p, rows = 3, n = 10}) => (<group position={p}>{Array.from({length: rows}, (_, r) => Array.from({length: n}, (_, i) => {
  const x = (i - (n - 1) / 2) * 0.75 + (r % 2) * 0.3, z = r * 0.9, c = ['#141a2c', '#1b2238', '#10141f'][(i + r) % 3];
  return (<group key={r + ':' + i} position={[x, r * 0.12, z]}>
    <mesh geometry={G.sph} material={col(c)} position={[0, 0.98, 0]} scale={[0.28, 0.3, 0.28]} />
    <mesh geometry={G.sph} material={col(c)} position={[0, 0.65, 0]} scale={[0.6, 0.45, 0.35]} />
  </group>); }))}</group>);
export {Card};
