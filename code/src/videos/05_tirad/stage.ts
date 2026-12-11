// "Hindi Siya Umatras" (Gregorio del Pilar, Pasong Tirad 1899) staging: who / what is where per frame.
// Three locations: the pass at the origin (attackers come up the trail from +z), an open ridge trail around X0, the town of today around XS.
import {TOTAL, shotAt, W, T, cl, ease, pop, SHOT_REAL, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};

export const X0 = 60, XS = -60;
export const WALL: V3 = [0, 0, -0.4];
export const GOYO: V3 = [0, 0, -1.25], K1: V3 = [-0.85, 0, -1.0], K2: V3 = [0.85, 0, -1.0], K3: V3 = [-0.35, 0, -1.55], K4: V3 = [0.45, 0, -1.6];
export const HAT: V3 = [0.15, 0.58, -0.4];                    // the hat on top of the wall (fall / end)
export const MAP: V3 = [X0 + 0.9, 1.45, -0.6];                // map card on the ridge (chase)
export type Loc = 'pass' | 'ridge' | 'town';
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number;
  loc: Loc; tone: number;                                    // 0 = cool morning, 1 = sunset
  wall: number;                                              // barricade built 0..1
  rifles: {who: string; flash: number}[];                    // defenders holding rifles aimed down the trail
  hat: number; map: number; mapK: number; sign: number; gate: number; mist: number;
};
const P = (who: PersonP['who'], p: V3, o: Partial<PersonP> = {}): PersonP => ({who, p, act: 'idle', expr: 'neutral', ...o});
const lerpV = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const talkIn = (lf: number, a: number, b = 1e9) => lf >= a && lf < b;
const Wn = (shot: string, word: string, n = 1) => Math.round((T(shot, word, n) - SHOT_REAL[shot]) * 30);
const DOWN: V3 = [0, 0.9, 4];                                 // where the defenders look: down the trail
const flashAt = (lf: number, a: number) => cl(1 - Math.abs(lf - a - 2) / 5);
/** the defenders at the wall (rifles optional) */
const defenders = (Pp: PersonP[], lf: number, o: {act?: PersonP['act']; expr?: PersonP['expr']; rifle?: boolean} = {}) => {
  Pp.push(P('kawal1', K1, {act: o.act ?? 'idle', expr: o.expr ?? 'neutral', gaze: DOWN, seed: 1}), P('kawal2', K2, {act: o.act ?? 'idle', expr: o.expr ?? 'neutral', gaze: DOWN, seed: 2}),
    P('kawal2', K3, {act: 'idle', expr: o.expr ?? 'neutral', gaze: DOWN, seed: 5, bg: true}), P('kawal1', K4, {act: 'idle', expr: o.expr ?? 'neutral', gaze: DOWN, seed: 7, bg: true}));
  void lf;
};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, n = s.name, Pp: PersonP[] = [];
  const st: Stage = {people: Pp, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0,
    loc: 'pass', tone: 0, wall: 1, rifles: [], hat: 0, map: 0, mapK: 0, sign: 0, gate: 0, mist: 0.6};
  switch (n) {
    case 'hook': {     // 24 years old, 60 soldiers: the young general in front of his few men
      const an = W('hook', 'animnapung');
      Pp.push(P('goyo', GOYO, {...seq(lf, [[0, 'idle', 'neutral'], [an, 'proud', 'proud']]), gaze: 'cam'}));
      defenders(Pp, lf); st.rifles = [{who: 'kawal1', flash: 0}, {who: 'kawal2', flash: 0}];
      break; }
    case 'general': {  // one of the youngest generals of the revolution
      const h = W('general', 'heneral');
      Pp.push(P('goyo', GOYO, {...seq(lf, [[0, 'present', 'neutral'], [h, 'proud', 'smug']]), gaze: 'cam'}));
      defenders(Pp, lf);
      break; }
    case 'chase': {    // 1899: the Americans chase Aguinaldo through the Ilocos mountains; the map draws the route
      st.loc = 'ridge'; st.mist = 0.5;
      const am = W('chase', 'amerikano'), il = W('chase', 'ilocos');
      st.map = pop((lf - 6) / 10); st.mapK = cl((lf - 10) / Math.max(10, il - 10));
      const u = ease(lf / Math.max(1, s.len)), pa = lerpV([X0 - 1.0, 0, -0.8], [X0 - 0.4, 0, 0.6], u);
      Pp.push(P('aguinaldo', pa, {act: 'walk', expr: 'worried', pace: 0.8}), P('kawal1', [pa[0] + 0.75, 0, pa[2] - 0.1], {act: 'walk', expr: 'neutral', pace: 0.8, seed: 3}));
      if (lf >= am - 6) { const v = ease((lf - am + 6) / 40); Pp.push(P('amer1', lerpV([X0 + 0.6, 0, 6.0], [X0 + 0.2, 0, 4.6], v), {act: 'walk', expr: 'angry', pace: 0.9}), P('amer2', lerpV([X0 + 1.4, 0, 6.6], [X0 + 1.0, 0, 5.2], v), {act: 'walk', expr: 'angry', pace: 0.9})); }
      break; }
    case 'order': {    // one order: block the trail at Tirad Pass
      const hr = W('order', 'harangan');
      st.wall = 0.15;
      Pp.push(P('goyo', [0, 0, -0.95], {...seq(lf, [[0, 'idle', 'neutral'], [hr - 4, 'point', 'angry']]), gaze: DOWN}));
      Pp.push(P('kawal1', K1, {act: 'idle', expr: 'worried', gaze: [0, 1, -0.95]}), P('kawal2', K2, {act: 'idle', expr: 'neutral', gaze: [0, 1, -0.95]}));
      break; }
    case 'doubt': {    // the enemy below laughs: "Bata pa 'yan." / "Ilang minuto lang 'yan." / "Kulang na kulang sila."
      st.wall = 0.25;
      const a = W('doubt', 'bata'), b = W('doubt', 'ilang'), c = W('doubt', 'kulang');
      const up: V3 = [0, 1.2, -1.0];
      Pp.push(P('amer1', [-0.6, 0, 4.6], {...seq(lf, [[0, 'cross', 'smug'], [a - 2, 'laugh', 'grin'], [b + 4, 'cross', 'smug']]), talk: talkIn(lf, a, b - 3), gaze: up}));
      Pp.push(P('amer2', [0.3, 0, 4.85], {...seq(lf, [[0, 'idle', 'smirk'], [b - 2, 'shrug', 'smug']]), talk: talkIn(lf, b, c - 3), gaze: up}));
      Pp.push(P('cop', [1.2, 0, 5.35], {...seq(lf, [[0, 'idle', 'smirk'], [c - 2, 'point', 'smug']]), talk: talkIn(lf, c), gaze: up}));
      break; }
    case 'wall': {     // they pile stones into a barricade across the narrow trail
      const bt = W('wall', 'bato');
      st.wall = 0.25 + 0.75 * ease((lf - 4) / Math.max(20, s.len - 10));
      Pp.push(P('goyo', [0.15, 0, -1.3], {...seq(lf, [[0, 'reach', 'neutral'], [bt + 10, 'proud', 'proud']]), gaze: [0, 0.4, -0.4]}));
      Pp.push(P('kawal1', K1, {act: 'reach', expr: 'tired', gaze: [-0.6, 0.3, -0.4], seed: 2}), P('kawal2', K2, {act: 'reach', expr: 'tired', gaze: [0.6, 0.3, -0.4], seed: 4}));
      break; }
    case 'fight': {    // one shot, another, another: they do not retreat
      const a = Wn('fight', 'isang'), b = Wn('fight', 'isa', 1), c = Wn('fight', 'isa', 2), h = W('fight', 'hindi');
      st.rifles = [{who: 'kawal1', flash: flashAt(lf, a)}, {who: 'kawal2', flash: flashAt(lf, b)}, {who: 'goyo', flash: flashAt(lf, c)}];
      Pp.push(P('goyo', GOYO, {...seq(lf, [[0, 'idle', 'angry'], [h, 'proud', 'angry']]), gaze: DOWN}));
      defenders(Pp, lf, {expr: 'angry'});
      break; }
    case 'flank': {    // someone finds another way up, behind them
      st.mist = 0.8;
      const u = ease(lf / Math.max(1, s.len));
      Pp.push(P('amer1', lerpV([1.2, 0, -5.4], [0.7, 0, -3.4], u), {act: 'walk', expr: 'neutral', pace: 0.7, gaze: [0, 1, -1.2]}), P('amer2', lerpV([1.9, 0, -6.0], [1.4, 0, -4.1], u), {act: 'walk', expr: 'neutral', pace: 0.7, seed: 5}));
      Pp.push(P('goyo', GOYO, {act: 'idle', expr: 'neutral', gaze: DOWN}));
      break; }
    case 'fall': {     // the young general falls: only his hat on the stones, in the mist
      st.hat = 1; st.mist = 1;
      break; }
    case 'escape': {   // the time they bought: Aguinaldo far away up the ridge
      st.loc = 'ridge'; st.mist = 0.6;
      const u = ease(lf / Math.max(1, s.len)), pa = lerpV([X0 - 1.2, 0, -2.8], [X0 - 2.2, 0, -5.4], u);
      Pp.push(P('aguinaldo', pa, {act: 'walk', expr: 'neutral', pace: 0.7}), P('kawal1', [pa[0] + 0.75, 0, pa[2] - 0.1], {act: 'walk', expr: 'neutral', pace: 0.7, seed: 6}));
      break; }
    case 'honor': {    // today: the town at the foot of the mountain and the PMA camp carry his name
      st.loc = 'town';
      const by = W('honor', 'bayan'), ka = W('honor', 'kampo');
      st.sign = pop((lf - 3) / 10); st.gate = pop((lf - ka + 4) / 10);
      break; }
    case 'end': {      // sunset at the wall: he did not retreat
      st.tone = 1; st.hat = 0; st.mist = 0.4;
      const hi = W('end', 'hindi');
      Pp.push(P('goyo', [0, 0, -0.95], {...seq(lf, [[0, 'idle', 'neutral'], [hi, 'proud', 'proud']]), gaze: 'cam'}));
      break; }
  }
  autoGaze(Pp, []);
  return st;
}
