// ENGINE kit "tirad": a narrow mountain pass in 1899 Ilocos for "Hindi Siya Umatras" (Gregorio del Pilar, Pasong Tirad).
//   Hero:  StoneWall (a barricade of stacked stones across the trail, grows with k) + Rifle (with muzzle flash + smoke).
//   Sets:  Pass (zig-zag dirt trail between two rock cliffs, pines, mist), Ridge (an open ridge trail for the escape),
//          Town (grass, road sign, a camp gate arch "FORT DEL PILAR").
//   Props: Hat (a buri hat lying on the stones), story cards (map of northern Luzon with the chase route).
// Sizes in metres for the short-legged cast (adult head top ~1.35 m). Flat toon colours, dark ink #241726.
import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
export type V3 = [number, number, number];
export const INK = '#241726';
const FONT = '"Archivo Black", Impact, "Arial Black", sans-serif';
const MC = new Map<string, THREE.Material>();
const mat = (k: string, f: () => THREE.Material) => { let m = MC.get(k); if (!m) { m = f(); MC.set(k, m); } return m; };
const toon = (k: string, o: THREE.MeshToonMaterialParameters) => mat(k, () => lookToon({side: THREE.DoubleSide, ...o}));
const basic = (k: string, o: THREE.MeshBasicMaterialParameters) => mat(k, () => new THREE.MeshBasicMaterial({side: THREE.DoubleSide, ...o}));
const col = (c: string) => toon('c' + c, {color: c});
const G = {box: new THREE.BoxGeometry(1, 1, 1), cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 16), plane: new THREE.PlaneGeometry(1, 1), sph: new THREE.SphereGeometry(0.5, 14, 10), dodec: new THREE.DodecahedronGeometry(0.5, 0)};
const R = (s: number) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
export const Pole: React.FC<{a: V3; b: V3; r: number; m: THREE.Material}> = ({a, b, r, m}) => {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length(); if (L < 1e-4) return null;
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return <mesh geometry={G.cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={[r * 2, L, r * 2]} castShadow />;
};
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')!] as const; };
const tex = (c: HTMLCanvasElement, aniso = 8) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t; };
const memo = new Map<string, THREE.Texture>();
const once = (k: string, f: () => THREE.Texture) => { let t = memo.get(k); if (!t) { t = f(); memo.set(k, t); } return t; };
const fit = (g: CanvasRenderingContext2D, t: string, x: number, y: number, max: number, fs: number) => { g.font = `900 ${fs}px ${FONT}`; while (g.measureText(t).width > max && fs > 10) { fs -= 2; g.font = `900 ${fs}px ${FONT}`; } g.fillText(t, x, y); };
const glowTex = (c: string) => once('tg' + c, () => { const [cc, g] = cv(128, 128), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, `rgba(${c},1)`); gr.addColorStop(0.35, `rgba(${c},.5)`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return tex(cc); });
const puffTex = () => once('puff', () => { const [c, g] = cv(128, 128); for (const [x, y, r] of [[64, 70, 34], [44, 62, 24], [86, 60, 26], [62, 46, 26]]) { const gr = g.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, 'rgba(240,236,228,.95)'); gr.addColorStop(1, 'rgba(240,236,228,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } return tex(c); });
export const Glow: React.FC<{p: V3; s: number; c?: string; op?: number}> = ({p, s, c = '255,220,150', op = 1}) => {
  if (op <= 0.01) return null; const o = Math.round(op * 20) / 20;
  const m = mat('tglow' + c + o, () => new THREE.SpriteMaterial({map: glowTex(c), transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false})) as THREE.SpriteMaterial;
  return <sprite material={m} position={p} scale={[s, s, 1]} />;
};
/** soft smoke / mist sprite */
export const Puff: React.FC<{p: V3; s: number; op?: number}> = ({p, s, op = 1}) => {
  if (op <= 0.01) return null; const o = Math.round(op * 20) / 20;
  const m = mat('puff' + o, () => new THREE.SpriteMaterial({map: puffTex(), transparent: true, opacity: o, depthWrite: false})) as THREE.SpriteMaterial;
  return <sprite material={m} position={p} scale={[s, s, 1]} />;
};
// ---------- story cards ----------
/** northern Luzon map: coast, mountains, the chase route ending at a star "PASONG TIRAD" */
export const mapTex = (k: number) => once('map' + Math.round(k * 10), () => { const [c, g] = cv(560, 720); g.lineJoin = g.lineCap = 'round';
  g.fillStyle = '#f2e6c8'; g.beginPath(); g.roundRect(8, 8, 544, 704, 26); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#9fc8e0'; g.fillRect(24, 90, 512, 606);
  g.beginPath(); g.moveTo(170, 110); g.bezierCurveTo(300, 90, 400, 140, 410, 230); g.bezierCurveTo(430, 330, 400, 420, 420, 520); g.bezierCurveTo(430, 600, 360, 660, 300, 690);
  g.lineTo(200, 690); g.bezierCurveTo(230, 600, 180, 520, 170, 430); g.bezierCurveTo(150, 330, 130, 250, 170, 110); g.closePath(); g.fillStyle = '#b8d08a'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#7a8a5a'; for (const [x, y] of [[300, 240], [330, 300], [290, 360], [320, 420], [280, 470]]) { g.beginPath(); g.moveTo(x - 26, y + 18); g.lineTo(x, y - 22); g.lineTo(x + 26, y + 18); g.closePath(); g.fill(); }
  g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, 'HILAGANG LUZON · 1899', 280, 52, 500, 40);
  g.font = `900 30px ${FONT}`; g.save(); g.translate(195, 300); g.rotate(-1.4); g.fillText('ILOCOS', 0, 0); g.restore();
  // route from the south up to Tirad (k = how much is drawn)
  const pts: [number, number][] = [[300, 640], [320, 560], [300, 480], [260, 410], [250, 330], [235, 270]];
  g.strokeStyle = '#c8432a'; g.lineWidth = 10; g.setLineDash([22, 16]); g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
  const n = Math.max(1, Math.round(k * (pts.length - 1))); for (let i = 1; i <= n; i++) g.lineTo(pts[i][0], pts[i][1]); g.stroke(); g.setLineDash([]);
  if (k > 0.95) { g.fillStyle = '#f2b234'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 14 : 32; g.lineTo(235 + Math.cos(a) * r, 270 + Math.sin(a) * r); } g.closePath(); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
    g.fillStyle = INK; g.beginPath(); g.roundRect(250, 190, 260, 56, 12); g.fillStyle = '#fbf3e0'; g.fill(); g.lineWidth = 6; g.stroke(); g.fillStyle = '#c8432a'; fit(g, 'PASONG TIRAD', 380, 218, 240, 34); }
  return tex(c); });
const signTex = (a: string, b: string) => once('ts' + a + b, () => { const [c, g] = cv(1024, 380);
  g.fillStyle = '#2f6f4a'; g.beginPath(); g.roundRect(10, 10, 1004, 360, 26); g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = '#fbf3e0'; g.lineWidth = 8; g.beginPath(); g.roundRect(34, 34, 956, 312, 18); g.stroke();
  g.fillStyle = '#fbf3e0'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, a, 512, 150, 900, 110); g.fillStyle = '#f2b234'; fit(g, b, 512, 270, 800, 70); return tex(c); });
const archTex = () => once('arch', () => { const [c, g] = cv(1200, 240); g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, 1200, 240); g.lineWidth = 14; g.strokeStyle = INK; g.strokeRect(7, 7, 1186, 226);
  g.fillStyle = '#2c3449'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, 'FORT DEL PILAR', 600, 120, 1080, 150); return tex(c); });

// =====================================================================================================================
// HERO: stone barricade across the trail. p = centre bottom, w wide, h high; k = how much of it is built (0..1)
// =====================================================================================================================
export const StoneWall: React.FC<{p: V3; w?: number; h?: number; k?: number; ry?: number}> = ({p, w = 2.6, h = 0.55, k = 1, ry = 0}) => {
  const rnd = R(7), stones: [number, number, number, number, string][] = [];
  const rows = 4, per = 9;
  for (let r = 0; r < rows; r++) for (let i = 0; i < per; i++) { const x = -w / 2 + (i + 0.5 + (r % 2) * 0.5) * w / per; if (x > w / 2) continue;
    stones.push([x + (rnd() - 0.5) * 0.06, (r + 0.5) * h / rows, (rnd() - 0.5) * 0.12, 0.17 + rnd() * 0.08, ['#8a8478', '#a09a8c', '#7a7468', '#958f82'][Math.floor(rnd() * 4)]]); }
  const n = Math.round(stones.length * Math.max(0, Math.min(1, k)));
  return (<group position={p} rotation={[0, ry, 0]}>{stones.slice(0, n).map(([x, y, z, s, c], i) =>
    <mesh key={i} geometry={G.dodec} material={col(c)} position={[x, y, z]} rotation={[i * 0.7, i * 1.3, 0]} scale={[s * 1.25, s * 0.85, s]} castShadow receiveShadow />)}</group>);
};
/** rifle held at `hand`, pointing along dir (unit, world); flash 0..1 = muzzle flash + smoke */
export const Rifle: React.FC<{hand: V3; dir: V3; flash?: number}> = ({hand, dir, flash = 0}) => {
  const a: V3 = [hand[0] - dir[0] * 0.28, hand[1] - dir[1] * 0.28 - 0.03, hand[2] - dir[2] * 0.28], b: V3 = [hand[0] + dir[0] * 0.5, hand[1] + dir[1] * 0.5, hand[2] + dir[2] * 0.5];
  const m: V3 = [hand[0] + dir[0] * 0.05, hand[1] + dir[1] * 0.05 - 0.01, hand[2] + dir[2] * 0.05];
  return (<group><Pole a={a} b={m} r={0.022} m={col('#6b3a1e')} /><Pole a={m} b={b} r={0.012} m={col('#3a3a46')} />
    {flash > 0.02 && <Glow p={[b[0] + dir[0] * 0.08, b[1] + dir[1] * 0.08, b[2] + dir[2] * 0.08]} s={0.5 * flash} c="255,200,90" />}
    {flash > 0.02 && <Puff p={[b[0] + dir[0] * 0.2, b[1] + 0.05, b[2] + dir[2] * 0.2]} s={0.45 * (1.4 - flash)} op={0.7 * flash} />}
  </group>);
};
/** buri hat (wide straw brim + low crown), lying (tilt) on the ground or stones */
export const Hat: React.FC<{p: V3; tilt?: number; ry?: number}> = ({p, tilt = 0.15, ry = 0.4}) => (<group position={p} rotation={[tilt, ry, 0]}>
  <mesh material={col('#e2c27a')} castShadow><cylinderGeometry args={[0.2, 0.2, 0.015, 24]} /></mesh>
  <mesh material={col('#d8b468')} position={[0, 0.045, 0]} castShadow><cylinderGeometry args={[0.08, 0.1, 0.08, 18]} /></mesh>
  <mesh material={col('#8a5a32')} position={[0, 0.012, 0]}><cylinderGeometry args={[0.102, 0.102, 0.02, 18]} /></mesh>
</group>);
const Pine: React.FC<{p: V3; h?: number}> = ({p, h = 2.4}) => (<group position={p}>
  <mesh material={col('#5a3a22')} position={[0, h * 0.15, 0]}><cylinderGeometry args={[0.06, 0.08, h * 0.3, 8]} /></mesh>
  {[0, 1, 2].map((i) => <mesh key={i} material={col(['#2f5a3a', '#3a6a44', '#447a4a'][i])} position={[0, h * (0.35 + i * 0.2), 0]} castShadow><coneGeometry args={[h * (0.3 - i * 0.07), h * 0.38, 8]} /></mesh>)}
</group>);
/** a rock cliff: stacked dodecahedra */
const Cliff: React.FC<{p: V3; w: number; h: number; d: number; seed: number}> = ({p, w, h, d, seed}) => {
  const rnd = R(seed), rocks: [number, number, number, number][] = [];
  for (let i = 0; i < 14; i++) rocks.push([(rnd() - 0.5) * w, rnd() * h, (rnd() - 0.5) * d, 0.8 + rnd() * 1.1]);
  return (<group position={p}>{rocks.map(([x, y, z, s], i) => <mesh key={i} geometry={G.dodec} material={col(['#7a6a58', '#8a7a64', '#6a5a4a'][i % 3])} position={[x, y, z]} rotation={[i, i * 2, 0]} scale={[s, s * 1.2, s]} castShadow receiveShadow />)}</group>);
};
const Ground: React.FC<{at: V3; c: string; size?: number}> = ({at, c, size = 140}) => <mesh geometry={G.plane} material={col(c)} rotation={[-Math.PI / 2, 0, 0]} position={at} scale={[size, size, 1]} receiveShadow />;
export const Sky: React.FC<{at: V3; top: string; bot: string}> = ({at, top, bot}) => {
  const t = once('sky' + top + bot, () => { const [c, g] = cv(32, 512), gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, top); gr.addColorStop(0.55, bot); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, 32, 512); return tex(c, 1); });
  return <mesh position={at} scale={[160, 160, 160]} material={basic('skyT' + top + bot, {map: t, side: THREE.BackSide, toneMapped: false, fog: false})}><sphereGeometry args={[1, 24, 16]} /></mesh>;
};
/** mountain ranges (cones) in layers */
export const Ranges: React.FC<{at: V3; tone?: number}> = ({at, tone = 0}) => {
  const L: [number, string, number][] = [[-22, '#4f7a4a', 1], [-38, '#6f957a', 1.3], [-58, '#97b2a8', 1.7]];
  return (<group position={at}>{L.map(([z, c0, s], li) => Array.from({length: 8}, (_, i) => { const c = new THREE.Color(c0).lerp(new THREE.Color('#c87a5a'), tone * 0.35 * (li + 1) / 3).getHexString();
    const x = (i - 3.5) * 12 * s + ((li * 5 + i * 7) % 7 - 3), h = (11 + ((i * 5 + li) % 5) * 2.4) * s;
    return <mesh key={li + ':' + i} position={[x, h / 2 - 1, z - (i % 3) * 2]} material={col('#' + c)} rotation={[0, i, 0]}><coneGeometry args={[8.5 * s, h, 6]} /></mesh>; }))}</group>);
};

// =====================================================================================================================
// SETS
// =====================================================================================================================
/** the pass at p: trail runs along z (attackers come up from +z), cliffs on both sides, wall at WALL_Z */
export const PASS = {wallZ: -0.4, trailW: 2.8};
export const Pass: React.FC<{p: V3; tone?: number; f: number; mist?: number}> = ({p, tone = 0, f, mist = 0.6}) => (<group position={p}>
  <Ground at={[0, 0, 0]} c="#8a7a54" />
  {/* trail strip + slope bands */}
  <mesh geometry={G.plane} material={col('#b08a5a')} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, 2]} scale={[PASS.trailW, 16, 1]} receiveShadow />
  {[-1, 1].map((s) => <Cliff key={s} p={[s * 3.2, 0, -1]} w={2.2} h={3.2} d={12} seed={s > 0 ? 11 : 23} />)}
  {[-1, 1].map((s) => <Cliff key={'b' + s} p={[s * 4.6, 0.5, -6]} w={2.6} h={4.5} d={6} seed={s > 0 ? 31 : 41} />)}
  {[[-2.3, 3.5], [2.4, 4.8], [-2.6, -3.2], [2.5, -2.6], [-1.9, 7], [2.1, 8.5], [-3.8, 1.2], [3.9, 0.4]].map(([x, z], i) => <Pine key={i} p={[x, 0, z]} h={2.2 + (i % 3) * 0.5} />)}
  <Ranges at={[0, 0, -6]} tone={tone} />
  {[[-1.5, 2.2, -4, 3.2], [1.8, 2.6, -6, 3.8], [0, 3.2, -9, 5]].map(([x, y, z, s], i) => <Puff key={i} p={[x + 0.2 * Math.sin(f * 0.01 + i), y, z]} s={s} op={mist * 0.6} />)}
</group>);
/** open ridge trail for the escape / chase (around p) */
export const Ridge: React.FC<{p: V3; tone?: number; f: number}> = ({p, tone = 0, f}) => (<group position={p}>
  <Ground at={[0, 0, 0]} c="#7a8a50" />
  <mesh geometry={G.plane} material={col('#b08a5a')} rotation={[-Math.PI / 2, 0, -0.5]} position={[0, 0.006, -2]} scale={[1.2, 22, 1]} receiveShadow />
  {[[-2.5, 1], [2.8, -1.5], [-3.4, -5], [3.2, -7], [-1.6, -9], [4.4, 2.5]].map(([x, z], i) => <Pine key={i} p={[x, 0, z]} h={2.4 + (i % 3) * 0.6} />)}
  <Cliff p={[-5, 0, -4]} w={3} h={3.5} d={8} seed={51} /><Cliff p={[5.5, 0, -3]} w={3} h={3} d={8} seed={61} />
  <Ranges at={[0, 0, -8]} tone={tone} />
  {[[-2, 2.0, -6, 4], [2.5, 2.4, -10, 5]].map(([x, y, z, s], i) => <Puff key={i} p={[x + 0.3 * Math.sin(f * 0.012 + i), y, z]} s={s} op={0.45} />)}
</group>);
/** today: grass, a town road sign, the camp gate arch */
export const Town: React.FC<{p: V3; sign: number; gate: number}> = ({p, sign, gate}) => (<group position={p}>
  <Ground at={[0, 0, 0]} c="#7aa84a" />
  <mesh geometry={G.plane} material={col('#5c5e6c')} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, 0]} scale={[2.4, 30, 1]} receiveShadow />
  <Ranges at={[0, 0, -10]} />
  {sign > 0.01 && <group position={[-1.9, 0, 1.2]} scale={[sign, sign, sign]}>
    {[-0.55, 0.55].map((x) => <mesh key={x} material={col('#d8d0c0')} position={[x, 0.7, 0]}><cylinderGeometry args={[0.04, 0.04, 1.4, 8]} /></mesh>)}
    <mesh geometry={G.plane} material={toon('tsign', {map: signTex('GREGORIO DEL PILAR', 'ILOCOS SUR')})} position={[0, 1.35, 0.03]} scale={[1.5, 0.56, 1]} />
  </group>}
  {gate > 0.01 && <group position={[0, 0, -3.5]} scale={[gate, gate, gate]}>
    {[-1.6, 1.6].map((x) => <mesh key={x} material={col('#f4f1ea')} position={[x, 1.2, 0]} castShadow><boxGeometry args={[0.45, 2.4, 0.45]} /></mesh>)}
    <mesh material={col('#f4f1ea')} position={[0, 2.55, 0]} castShadow><boxGeometry args={[3.9, 0.55, 0.5]} /></mesh>
    <mesh geometry={G.plane} material={toon('archT', {map: archTex()})} position={[0, 2.55, 0.26]} scale={[3.6, 0.5, 1]} />
    <mesh material={col('#c8432a')} position={[0, 2.95, 0]}><boxGeometry args={[3.9, 0.12, 0.52]} /></mesh>
  </group>}
</group>);
