// "Ilaw na Tubig-Alat" (Aisa Mijeno, SALt lamp) staging: who / what is where per frame.
// Three locations: the nipa hut work room at the origin (night / day), the Kalinga mountain barrio around X0, the conference stage around XS.
import {TOTAL, shotAt, W, T, cl, ease, pop, SHOT_REAL, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};

export const X0 = 60;                                     // Kalinga barrio centre (exterior)
export const XS = -60;                                    // conference stage centre
// ---- hut work room (origin) ----
export const TBL: V3 = [0.35, 0, -1.35], TH = 0.62;      // work table (top at TH)
export const LAMP: V3 = [0.42, TH, -1.38];                // SALt lamp base centre
export const GLASS0: V3 = [0.02, TH, -1.22];              // glass resting on the table
export const JAR: V3 = [-0.06, TH, -1.45];                // salt jar
export const PHONE: V3 = [0.78, TH, -1.22];               // phone on the table (glow beat)
export const PORT: V3 = [LAMP[0] + 0.045, LAMP[1] + 0.024 + 0.16 + 0.02, LAMP[2] + 0.08];
export const AISA: V3 = [-0.55, 0, -0.85], RAPH: V3 = [1.12, 0, -1.93];
export const DULANG: V3 = [-1.75, 0, -1.7], GASERA: V3 = [-1.75, 0.4, -1.7];
export const CLOCK: V3 = [1.2, 1.32, -2.13];              // wall clock card (back wall)
export const DIAG: V3 = [0.42, 1.25, -1.6];               // "how it works" card above the table
export const NOCARD: V3 = [-1.3, 1.25, -1.55];            // walang gaas / usok / sunog card near the old gasera
export const IDEA: V3 = [-0.95, 1.72, -0.75];               // thought bubble over Aisa (idea beat)
// ---- mountain barrio (X0) ----
export const BENCH: V3 = [X0 + 0.1, 0, -0.2];             // bamboo bench in the yard (top at 0.45) with a lit lamp in doubted / end
export const YLAMP: V3 = [X0 + 0.1, 0.45, -0.2];
// ---- stage (XS) ----
export const CH_A: V3 = [XS, 0, -0.9], CH_1: V3 = [XS - 1.35, 0, 0.35], CH_2: V3 = [XS + 1.35, 0, 0.35];

export type Loc = 'hut' | 'mount' | 'stage';
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number;
  loc: Loc; night: number;                                // 1 = night, 0 = day
  led: number;                                            // SALt lamp light 0..1
  water: number;                                          // lamp reservoir level 0..1
  lamp: number;                                           // gasera flame 0..1 (0 = no gasera shown lit)
  lampK: number;                                          // SALt lamp visible scale (0 = not on the table)
  glass?: {p: V3; tilt: number; water: number; salt: number; hand?: string}; pour: number; saltFall: number;
  clock2?: {label: string; hand: number}; phone: number; diagram: number; diagStep: number; noN: number; noK: number; idea: number;
  bottle?: string;                                        // who carries the kerosene bottle
  gaseraHand?: string;                                    // who carries the gasera outside
  hutsLit: number; hutsLed: number;                       // barrio windows: warm gasera glow / cool LED light
  yardLamp: number;                                       // lit SALt lamp on the yard bench
};

const P = (who: PersonP['who'], p: V3, o: Partial<PersonP> = {}): PersonP => ({who, p, act: 'idle', expr: 'neutral', ...o});
const lerpV = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const talkIn = (lf: number, a: number, b = 1e9) => lf >= a && lf < b;
/** local frame of the n-th occurrence of `word` in shot `shot` */
const Wn = (shot: string, word: string, n = 1) => Math.round((T(shot, word, n) - SHOT_REAL[shot]) * 30);
const TABLE_GAZE: V3 = [LAMP[0], 0.85, LAMP[2]];
/** pouring glass held above the lamp's fill cap */
const POUR: V3 = [LAMP[0] - 0.17, LAMP[1] + 0.27, LAMP[2] + 0.02];

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, n = s.name, Pp: PersonP[] = [];
  const st: Stage = {people: Pp, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0,
    loc: 'hut', night: 1, led: 0, water: 0, lamp: 0, lampK: 1, pour: 0, saltFall: 0, phone: 0, diagram: 0, diagStep: 0, noN: 0, noK: 0, idea: 0,
    hutsLit: 0, hutsLed: 0, yardLamp: 0};
  switch (n) {
    case 'hook': {   // night, dark room: she pours salt water into the lamp -> it lights up on "nagliwanag"
      const b = W('hook', 'nagbuhos'), nl = W('hook', 'nagliwanag');
      const up = ease((lf - b + 2) / 12), tilt = 1.25 * ease((lf - b - 6) / 10);
      st.glass = {p: lerpV(GLASS0, POUR, up), tilt, water: 0.8 * (1 - cl((lf - b - 14) / (nl - b - 14))), salt: 0.6};
      st.pour = lf > b + 13 && lf < nl - 2 ? 1 : 0; st.water = cl((lf - b - 14) / (nl - b - 14));
      st.led = ease((lf - nl) / 5); st.lamp = 0;
      Pp.push(P('aisa', AISA, {...seq(lf, [[0, 'idle', 'neutral'], [b - 4, 'reach', 'neutral'], [nl, 'reach', 'surprised'], [nl + 14, 'cheer', 'grin']]), gaze: TABLE_GAZE}));
      break; }
    case 'gasera': {   // mountain barrio at night: the only lights are gasera flames
      st.loc = 'mount'; st.night = 1; st.hutsLit = 0.45; st.gaseraHand = 'apo';
      Pp.push(P('apo', [X0 - 0.35, 0, 1.4], {act: 'present', expr: 'tired', gaze: [X0 - 0.1, 1.0, 1.4]}));
      Pp.push(P('bata', [X0 + 0.45, 0, 1.55], {act: 'idle', expr: 'sad', gaze: [X0 - 0.35, 0.9, 1.4]}));
      break; }
    case 'walk': {     // day: apo + bata walk down the trail with an empty kerosene bottle
      st.loc = 'mount'; st.night = 0; st.bottle = 'bata';
      const u = cl(lf / Math.max(1, s.len)), a: V3 = [X0 + 3.8, 0, -2.6], b: V3 = [X0 - 1.0, 0, 3.2];
      const pa = lerpV(a, b, u), pb = lerpV([a[0] + 0.7, 0, a[2] + 0.35], [b[0] + 0.7, 0, b[2] + 0.35], u);
      Pp.push(P('apo', pa, {act: 'tiredWalk', expr: 'tired', pace: 0.8}), P('bata', pb, {act: 'walk', expr: 'tired', pace: 1.0, seed: 4}));
      break; }
    case 'aisa': {     // night, inside: Aisa walks in through the door and greets apo by the gasera
      st.lamp = 1; st.lampK = 0;
      const u = ease(lf / 40), pa = lerpV([-2.25, 0, 0.35], [-0.95, 0, -0.65], u);
      const ai = W('aisa', 'aisa');
      Pp.push(P('aisa', pa, {...(lf < 40 ? {act: 'walk', expr: 'happy'} : seq(lf, [[40, 'wave', 'happy'], [ai, 'proud', 'smug']])), gaze: [-0.05, 1, -0.75], pace: 0.9}));
      Pp.push(P('apo', [-0.05, 0, -0.75], {act: 'idle', expr: 'happy', gaze: [pa[0], 1, pa[2]]}));
      break; }
    case 'idea': {     // she stares at the gasera: what if water + salt were enough? thought bubble pops on "tubig"
      st.lamp = 0.9; st.lampK = 0;
      const tb = W('idea', 'tubig');
      st.idea = pop((lf - tb + 3) / 9);
      Pp.push(P('aisa', [-0.95, 0, -0.65], {...seq(lf, [[0, 'think', 'neutral'], [tb, 'eureka', 'surprised'], [tb + 30, 'think', 'smirk']]), gaze: GASERA}));
      Pp.push(P('apo', [-0.05, 0, -0.75], {act: 'idle', expr: 'neutral', gaze: [-0.95, 1, -0.65]}));
      break; }
    case 'doubt': {    // day yard: three doubters, one line each
      st.loc = 'mount'; st.night = 0;
      const a = W('doubt', "imposible"), b = W('doubt', 'laruan'), c = W('doubt', 'asin');
      const AI: V3 = [X0 + 2.4, 0, 2.6];
      Pp.push(P('mang', [X0 - 1.25, 0, 1.25], {...seq(lf, [[0, 'cross', 'smug'], [a, 'shrug', 'smug'], [b + 6, 'cross', 'smug']]), talk: talkIn(lf, a, b - 3), gaze: AI}));
      Pp.push(P('lolo', [X0 + 0.05, 0, 0.95], {...seq(lf, [[0, 'idle', 'smirk'], [b - 2, 'laugh', 'grin'], [c, 'idle', 'smug']]), talk: talkIn(lf, b, c - 3), gaze: AI}));
      Pp.push(P('aling', [X0 + 1.25, 0, 1.25], {...seq(lf, [[0, 'idle', 'smirk'], [c - 2, 'point', 'angry']]), talk: talkIn(lf, c), gaze: AI}));
      Pp.push(P('aisa', AI, {act: 'idle', expr: 'neutral', gaze: [X0, 1, 1.1]}));
      break; }
    case 'build': {    // day, work room: Aisa + Raphael. glass of water -> salt -> pour into the lamp
      st.night = 0; st.lamp = 0;
      const rp = W('build', 'raphael'), is = Wn('build', 'isang'), ka = W('build', 'kaunting'), ib = W('build', 'ibuhos');
      st.lampK = pop((lf - 4) / 10);
      const up = ease((lf - ib) / 10), tilt = 1.25 * ease((lf - ib - 6) / 10);
      st.glass = {p: lerpV(GLASS0, POUR, up), tilt, water: (0.8 * pop((lf - is) / 8)) * (1 - cl((lf - ib - 14) / 26)), salt: cl((lf - ka - 6) / 14)};
      st.saltFall = lf > ka && lf < ka + 22 ? 1 : 0;
      st.pour = lf > ib + 13 && lf < ib + 40 ? 1 : 0; st.water = cl((lf - ib - 14) / 26);
      Pp.push(P('aisa', AISA, {...seq(lf, [[0, 'proud', 'proud'], [is - 6, 'present', 'happy'], [ka, 'reach', 'neutral'], [ib - 2, 'reach', 'neutral']]), gaze: TABLE_GAZE}));
      Pp.push(P('raphael', RAPH, {...seq(lf, [[0, 'idle', 'neutral'], [rp - 2, 'wave', 'happy'], [rp + 24, 'idle', 'neutral']]), gaze: TABLE_GAZE}));
      break; }
    case 'light': {    // night: the lamp keeps burning; the wall clock spins 1 minute -> 1 hour -> 8 hours
      st.led = 1; st.water = 1; st.lamp = 0;
      const a = Wn('light', 'isang', 1), b = Wn('light', 'isang', 2), c = W('light', 'walong');
      const lab = lf < b ? '1 MINUTO' : lf < c ? '1 ORAS' : '8 ORAS';
      const h = lf < b ? 0.002 * ease((lf - a) / 10) : lf < c ? 0.002 + (1 / 12) * ease((lf - b) / 12) : 1 / 12 + (8 / 12 - 1 / 12) * ease((lf - c) / 18);
      st.clock2 = {label: lab, hand: h};
      Pp.push(P('aisa', AISA, {...seq(lf, [[0, 'idle', 'neutral'], [c, 'cheer', 'grin']]), gaze: TABLE_GAZE}));
      Pp.push(P('raphael', RAPH, {...seq(lf, [[0, 'cross', 'neutral'], [b, 'idle', 'surprised'], [c + 4, 'bounce', 'grin']]), gaze: TABLE_GAZE}));
      break; }
    case 'glow': {     // still lit; a phone charges from the lamp's USB port
      st.led = 1; st.water = 1; st.clock2 = {label: '8 ORAS', hand: 8 / 12};
      const sk = W('glow', 'saksakan'); st.phone = lf >= sk - 6 ? 0.25 + 0.75 * ease((lf - sk) / 60) : 0;
      Pp.push(P('aisa', AISA, {act: 'proud', expr: 'proud', gaze: TABLE_GAZE}), P('raphael', RAPH, {...seq(lf, [[0, 'idle', 'happy'], [sk, 'point', 'grin']]), gaze: [PHONE[0], 0.7, PHONE[2]]}));
      break; }
    case 'how': {      // cut-away card: metal -> salt water bridge -> LED; then WALANG gaas / usok / sunog
      st.led = 1; st.water = 1; st.phone = 1; st.clock2 = {label: '8 ORAS', hand: 8 / 12};
      const me = W('how', 'metal'), tu = W('how', 'tubigalat'), pa = W('how', 'parang');
      const w1 = Wn('how', 'walang', 1), w2 = Wn('how', 'walang', 2), w3 = Wn('how', 'walang', 3);
      st.diagram = pop((lf - me + 6) / 9) * (1 - cl((lf - w1 + 8) / 6)); st.diagStep = lf < tu ? 0 : lf < pa ? 1 : lf < pa + 30 ? 2 : 3;
      st.noK = pop((lf - w1 + 6) / 8); st.noN = lf < w1 ? 0 : lf < w2 ? 1 : lf < w3 ? 2 : 3;
      Pp.push(P('aisa', AISA, {...seq(lf, [[0, 'present', 'proud'], [w1, 'proud', 'smug']]), gaze: 'cam'}), P('raphael', RAPH, {act: 'idle', expr: 'happy', gaze: TABLE_GAZE}));
      break; }
    case 'doubted': {  // night yard: the doubters stare at a lit SALt lamp on the bench
      st.loc = 'mount'; st.night = 1; st.yardLamp = 1; st.hutsLit = 0.3;
      const lg: V3 = [YLAMP[0], 0.7, YLAMP[2]];
      Pp.push(P('mang', [X0 - 0.95, 0, -0.85], {...seq(lf, [[0, 'idle', 'surprised'], [10, 'idle', 'shock']]), gaze: lg}));
      Pp.push(P('lolo', [X0 + 0.1, 0, -1.0], {act: 'idle', expr: 'surprised', gaze: lg}));
      Pp.push(P('aling', [X0 + 1.1, 0, -0.85], {...seq(lf, [[0, 'idle', 'smirk'], [12, 'idle', 'surprised']]), gaze: lg}));
      break; }
    case 'apec': {     // the stage in Manila: Aisa in the centre chair, two panelists seen from behind
      st.loc = 'stage'; st.night = 0;
      const ob = W('apec', 'obama'), jm = W('apec', 'jack');
      Pp.push(P('aisa', CH_A, {sit: true, ...seq(lf, [[0, 'idle', 'happy'], [ob + 10, 'talk', 'happy'], [jm + 12, 'present', 'proud']]), talk: lf > ob + 10 && lf < jm, gaze: [CH_1[0], 1, CH_1[2]]}));
      Pp.push(P('suit1', CH_1, {sit: true, act: lf >= ob - 2 && lf < ob + 24 ? 'present' : 'idle', expr: 'neutral', view: 'back', gaze: [CH_A[0], 1, CH_A[2]], talk: lf >= ob && lf < ob + 10}));
      Pp.push(P('suit2', CH_2, {sit: true, act: lf >= jm ? 'cheer' : 'idle', expr: 'happy', view: 'back', gaze: [CH_A[0], 1, CH_A[2]]}));
      break; }
    case 'end': {      // night, the whole barrio glows with cool LED light
      st.loc = 'mount'; st.night = 1; st.yardLamp = 1; st.hutsLed = ease(lf / 45);
      const ng = W('end', 'ngayon');
      Pp.push(P('aisa', [X0 - 0.55, 0, 0.75], {...seq(lf, [[0, 'idle', 'happy'], [ng, 'proud', 'smug']]), gaze: 'cam'}));
      Pp.push(P('apo', [X0 + 0.75, 0, 0.7], {act: 'idle', expr: 'happy', gaze: [YLAMP[0], 0.7, YLAMP[2]]}));
      Pp.push(P('bata', [X0 + 0.15, 0, 1.25], {...seq(lf, [[0, 'idle', 'happy'], [ng + 6, 'bounce', 'grin']]), gaze: [YLAMP[0], 0.7, YLAMP[2]]}));
      break; }
  }
  autoGaze(Pp, []);
  return st;
}
