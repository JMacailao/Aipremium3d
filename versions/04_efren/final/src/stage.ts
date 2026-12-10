// "Ang Batang Nasa Kahon" (Efren "Bata" Reyes) staging: who / what is where per frame.
// Three locations: the Manila pool hall LUCKY 13 at the origin, a Houston pool hall (1985) around X0, the 1999 world-final arena around XS.
import {TOTAL, shotAt, W, T, cl, ease, pop, SHOT_REAL, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {TH, TD, BALL, POCKETS, CRATE_H, rack9, type BallS} from '../../engine/kits/pool/pool';
export {TOTAL, shotAt};

export const X0 = 60;                                       // Houston hall centre
export const XS = -60;                                      // arena centre
export const TB: V3 = [0, 0, -0.7];                         // Manila table centre
export const TBH: V3 = [X0, 0, -0.7];                       // Houston table centre
export const TBA: V3 = [XS, 0, 0];                          // arena table centre
export const CRATES: V3 = [0.42, 0, TB[2] + TD / 2 + 0.3];  // the kid's crate stack (2 high), in front of the table
export const KID_ON: V3 = [CRATES[0], 2 * CRATE_H, CRATES[2]];
export const SIGN: V3 = [-1.9, 1.75, -2.53];                // LUCKY 13 sign (back wall, left)
export const BOARD: V3 = [X0 + 1.85, 1.35, -2.52];          // Houston bracket board

export type Loc = 'hall' | 'houston' | 'arena';
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number;
  loc: Loc; night: number; lamps: number;
  balls: BallS[];                                            // balls on the scene's table (table-local)
  cue?: {who: string; tip: V3; back: number};               // cue held by `who`, tip at a world point, pulled back `back` m
  broom?: string; crates: number;                            // who sweeps / crate stack height at CRATES (0 = none)
  board?: {name: string; win: boolean; k: number};           // bracket board
  magic: number; trophy?: {who?: string; k: number}; flash: number; tv: boolean; noAud?: boolean;
};

const P = (who: PersonP['who'], p: V3, o: Partial<PersonP> = {}): PersonP => ({who, p, act: 'idle', expr: 'neutral', ...o});
const lerpV = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const talkIn = (lf: number, a: number, b = 1e9) => lf >= a && lf < b;
const Wn = (shot: string, word: string, n = 1) => Math.round((T(shot, word, n) - SHOT_REAL[shot]) * 30);
const W2 = (tb: V3, b: {x: number; z: number}): V3 => [tb[0] + b.x, TH + BALL, tb[2] + b.z];
/** a ball that rolls from (x0,z0) into pocket k between local frames a and a+dur, then sinks */
const shotBall = (lf: number, a: number, x0: number, z0: number, k: number, c: string, dur = 14, stripe = false): BallS => {
  const [px, pz] = POCKETS[k], u = ease((lf - a) / dur), s = cl((lf - a - dur) / 5);
  return {x: x0 + (px - x0) * u, z: z0 + (pz - z0) * u, c, stripe, y: -0.09 * s};
};
/** the cue ball: moves a little toward the object ball when struck */
const cueBall = (lf: number, a: number, x0: number, z0: number, tx: number, tz: number): BallS => {
  const u = ease((lf - a + 4) / 8) * 0.55; return {x: x0 + (tx - x0) * u, z: z0 + (tz - z0) * u, c: '#f8f4ea'};
};
/** a few balls scattered for "table in play" */
const SCATTER: BallS[] = [{x: -0.5, z: -0.15, c: '#c8432a'}, {x: -0.18, z: 0.2, c: '#2a5f9a'}, {x: 0.3, z: -0.25, c: '#6a3a8a', stripe: true}, {x: 0.55, z: 0.12, c: '#e07a2a'}];

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, n = s.name, Pp: PersonP[] = [];
  const st: Stage = {people: Pp, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0,
    loc: 'hall', night: 1, lamps: 1, balls: [], crates: 2, magic: 0, flash: 0, tv: false};
  const kidAim = (tbl: V3, cb: {x: number; z: number}, ob: {x: number; z: number}) => { st.cue = {who: 'efrenkid', tip: W2(tbl, {x: cb.x + (cb.x - ob.x) * 0.25, z: cb.z + (cb.z - ob.z) * 0.25}), back: 0}; };
  switch (n) {
    case 'hook': {   // night: the kid on two crates, cue in hand; he sinks a ball on "maabot"
      const a = W('hook', 'maabot');
      const cb = cueBall(lf, a, 0.3, 0.18, -0.3, -0.12);
      st.balls = [cb, shotBall(lf, a + 4, -0.3, -0.12, 0, '#c8432a'), ...SCATTER.slice(1)];
      kidAim(TB, {x: 0.3, z: 0.18}, {x: -0.3, z: -0.12}); st.cue!.back = 0.08 * (1 - ease((lf - a + 6) / 5));
      Pp.push(P('efrenkid', KID_ON, {...seq(lf, [[0, 'reach', 'neutral'], [a + 14, 'cheer', 'grin']]), gaze: W2(TB, {x: -0.3, z: -0.12})}));
      Pp.push(P('man', [-1.5, 0, 0.55], {act: 'cross', expr: 'smirk', gaze: [KID_ON[0], 1, KID_ON[2]], bg: true}));
      break; }
    case 'lucky': {  // day: the uncle's pool hall, LUCKY 13; the boy arrives with a small bag
      st.night = 0; st.lamps = 0.4; st.crates = 0; st.balls = rack9(-0.35, 0);
      const u = ease(lf / 45), pk: V3 = lerpV([-2.4, 0, 1.3], [-0.9, 0, 0.75], u), ti = W('lucky', 'tiyuhin');
      Pp.push(P('efrenkid', pk, {act: lf < 45 ? 'walk' : 'idle', expr: 'surprised', pace: 1.1, gaze: [0.2, 1, 0.6]}));
      Pp.push(P('tiyo', [0.25, 0, 0.6], {...seq(lf, [[0, 'idle', 'neutral'], [ti - 4, 'wave', 'happy']]), gaze: [pk[0], 0.8, pk[2]]}));
      break; }
    case 'sleep': {  // night: he sweeps, then sleeps sitting on the table
      st.crates = 0; st.balls = []; st.lamps = 0.5;
      const dn = W('sleep', 'doon');
      if (lf < dn) { const u = ease(lf / 40); st.broom = 'efrenkid'; Pp.push(P('efrenkid', lerpV([-1.05, 0, 0.7], [-0.75, 0, 0.8], u), {act: 'push', expr: 'tired', pace: 0.5})); }
      else Pp.push(P('efrenkid', [0.35, TH - 0.15, TB[2] + 0.05], {sit: true, act: 'slump', expr: 'closed', view: 'front'}));
      break; }
    case 'practice': {  // morning: he wakes and shoots again; the regulars call him "Bata"
      st.night = 0; st.lamps = 0.6;
      const a = W('practice', 'tira'), b = W('practice', 'bata');
      const cb = cueBall(lf, a, 0.3, 0.18, 0.15, -0.3);
      st.balls = [cb, shotBall(lf, a + 4, 0.15, -0.3, 1, '#2a5f9a'), SCATTER[0], SCATTER[3]];
      kidAim(TB, {x: 0.3, z: 0.18}, {x: 0.15, z: -0.3});
      Pp.push(P('efrenkid', KID_ON, {...seq(lf, [[0, 'reach', 'neutral'], [a + 16, 'proud', 'happy']]), gaze: W2(TB, {x: 0.15, z: -0.3})}));
      Pp.push(P('tiyo', [-1.5, 0, 0.55], {...seq(lf, [[0, 'idle', 'neutral'], [b - 4, 'point', 'grin']]), talk: talkIn(lf, b - 2, b + 18), gaze: [KID_ON[0], 1, KID_ON[2]]}));
      break; }
    case 'doubt': {  // three men laugh at the small boy, one line each
      st.lamps = 1;
      const a = W('doubt', 'ang'), b = W('doubt', 'bata'), c = W('doubt', 'hindi');
      st.balls = SCATTER;
      Pp.push(P('efrenkid', KID_ON, {act: 'idle', expr: 'neutral', gaze: [-1.2, 1, 0.8]}));
      const kd: V3 = [KID_ON[0], 1, KID_ON[2]];
      Pp.push(P('man', [-1.55, 0, 0.75], {...seq(lf, [[0, 'cross', 'smug'], [a, 'point', 'smug'], [b + 6, 'cross', 'smug']]), talk: talkIn(lf, a, b - 3), gaze: kd}));
      Pp.push(P('shopper2', [-0.75, 0, 1.15], {...seq(lf, [[0, 'idle', 'smirk'], [b - 2, 'laugh', 'grin'], [c, 'idle', 'smug']]), talk: talkIn(lf, b, c - 3), gaze: kd}));
      Pp.push(P('magee', [1.45, 0, 0.85], {...seq(lf, [[0, 'idle', 'smirk'], [c - 2, 'shrug', 'smug']]), talk: talkIn(lf, c), gaze: kd}));
      break; }
    case 'houston': {   // 1985: the grown man walks into a Houston pool hall; nobody looks twice
      st.loc = 'houston'; st.night = 0; st.crates = 0; st.balls = SCATTER; st.board = {name: '???', win: false, k: 1};
      const u = ease(lf / 70), pe: V3 = lerpV([X0 - 2.6, 0, 1.4], [X0 - 0.4, 0, 0.8], u);
      Pp.push(P('efren', pe, {act: lf < 70 ? 'walk' : 'idle', expr: 'smirk', pace: 0.9, gaze: [X0 + 1, 1, 0.6]}));
      Pp.push(P('rancher', [X0 + 1.2, 0, 0.65], {act: 'cross', expr: 'neutral', gaze: [X0 + 1.9, 1, -0.4]}));
      Pp.push(P('youngman', [X0 + 2.1, 0, 0.2], {act: 'idle', expr: 'neutral', gaze: [X0 + 1.2, 1, 0.65]}));
      break; }
    case 'alias': {     // he signs up as CESAR MORALES; the name pops on the board
      st.loc = 'houston'; st.night = 0; st.crates = 0; st.balls = SCATTER;
      const c = W('alias', 'cesar'); st.board = {name: lf < c ? '???' : 'CESAR MORALES', win: false, k: lf < c ? 1 : pop((lf - c) / 8)};
      Pp.push(P('efren', [X0 + 1.0, 0, -1.9], {...seq(lf, [[0, 'idle', 'neutral'], [c - 6, 'point', 'smirk'], [c + 30, 'wink', 'wink']]), gaze: c - 6 <= lf && lf < c + 30 ? BOARD : 'cam'}));
      Pp.push(P('rancher', [X0 - 1.0, 0, 0.65], {act: 'idle', expr: 'neutral', gaze: [X0 + 1.0, 1, -1.9]}));
      break; }
    case 'win': {       // game after game: balls sink on each beat; the board turns gold on "kampeon"
      st.loc = 'houston'; st.night = 0; st.crates = 0;
      const a = Wn('win', 'isang', 1), b = Wn('win', 'isang', 2), c = W('win', 'kampeon');
      st.balls = [cueBall(lf, b, 0.25, 0.2, -0.1, 0.25), shotBall(lf, a + 2, 0.2, -0.25, 2, '#c8432a'), shotBall(lf, b + 4, -0.1, 0.25, 4, '#2a5f9a'), shotBall(lf, c - 4, -0.5, -0.2, 0, '#f2c234', 14, true)];
      st.cue = {who: 'efren', tip: W2(TBH, {x: 0.38, z: 0.27}), back: 0.06 * (1 - ease(((lf - b) % 40 + 40) % 40 / 6))};
      st.board = {name: 'CESAR MORALES', win: lf >= c, k: lf >= c ? pop((lf - c) / 8) : 1};
      Pp.push(P('efren', [X0 + 0.55, 0, TBH[2] + TD / 2 + 0.3], {...seq(lf, [[0, 'reach', 'neutral'], [c + 2, 'cheer', 'grin']]), gaze: W2(TBH, {x: -0.1, z: 0.25})}));
      Pp.push(P('rancher', [X0 - 1.4, 0, 0.7], {...seq(lf, [[0, 'cross', 'smirk'], [b, 'idle', 'surprised'], [c, 'idle', 'shock']]), gaze: [X0 + 0.55, 1, 0.1]}));
      Pp.push(P('youngman', [X0 - 2.1, 0, 0.1], {...seq(lf, [[0, 'idle', 'neutral'], [c, 'idle', 'shock']]), gaze: [X0 + 0.55, 1, 0.1]}));
      break; }
    case 'reveal': {    // the name on the board flips: CESAR MORALES -> EFREN REYES
      st.loc = 'houston'; st.night = 0; st.crates = 0; st.balls = [];
      const e = W('reveal', 'efren');
      st.board = {name: lf < e ? 'CESAR MORALES' : 'EFREN REYES', win: true, k: lf < e ? 1 : pop((lf - e) / 8)};
      Pp.push(P('efren', [X0 + 0.3, 0, -1.9], {...seq(lf, [[0, 'idle', 'neutral'], [e, 'proud', 'smug']]), gaze: 'cam'}));
      Pp.push(P('rancher', [X0 - 1.2, 0, 0.75], {...seq(lf, [[0, 'idle', 'surprised'], [e, 'idle', 'shock']]), gaze: BOARD}));
      Pp.push(P('youngman', [X0 - 0.3, 0, 1.15], {...seq(lf, [[0, 'idle', 'neutral'], [e + 4, 'idle', 'shock']]), gaze: BOARD}));
      break; }
    case 'magic': {     // THE MAGICIAN: one ball curves around another into the pocket
      st.loc = 'houston'; st.night = 0; st.crates = 0;
      const m = W('magic', 'magician'), bl = W('magic', 'bola');
      st.magic = pop((lf - m + 4) / 10) * (1 - cl((lf - bl + 4) / 6));
      const u = ease((lf - bl) / 26), ang = Math.PI * u;   // curve around the blocker at (-0.2, 0)
      const cbx = 0.45 - 1.05 * u, cbz = 0.05 + 0.28 * Math.sin(ang);
      st.balls = [{x: cbx, z: cbz, c: '#f8f4ea'}, {x: -0.2, z: 0.02, c: '#141018'}, shotBall(lf, bl + 22, -0.62, 0.02, 3, '#c8432a', 8)];
      Pp.push(P('efren', [X0 + 0.95, 0, TBH[2] + TD / 2 + 0.3], {...seq(lf, [[0, 'present', 'smirk'], [bl + 26, 'proud', 'smug']]), gaze: W2(TBH, {x: cbx, z: cbz})}));
      break; }
    case 'world': {     // 1999, on TV: the final ball drops, the trophy rises
      st.loc = 'arena'; st.night = 1; st.crates = 0; st.tv = true;
      const ch = W('world', 'championship'), bu = W('world', 'buong');
      st.balls = [{x: 0.3, z: 0.1, c: '#f8f4ea'}, shotBall(lf, ch - 16, -0.2, -0.2, 0, '#f2c234', 14, true)];
      st.flash = cl(1 - Math.abs(lf - ch) / 6) * 0.6;
      st.trophy = {who: 'efren', k: pop((lf - ch - 6) / 10)};
      Pp.push(P('efren', [XS + 0.2, 0, TBA[2] + TD / 2 + 0.32], {...seq(lf, [[0, 'reach', 'neutral'], [ch - 2, 'cheer', 'grin'], [bu, 'present', 'proud']]), gaze: lf < ch ? W2(TBA, {x: -0.2, z: -0.2}) : 'cam'}));
      Pp.push(P('preacher', [XS - 1.7, 0, 0.9], {act: lf > ch ? 'cheer' : 'idle', expr: lf > ch ? 'happy' : 'neutral', gaze: [XS + 0.2, 1, 0.75]}));
      break; }
    case 'end': {       // back in the empty LUCKY 13: the two crates by the table
      st.night = 1; st.lamps = 0.35; st.balls = SCATTER.slice(0, 2);
      break; }
    case 'up': {        // low angle: the champion with the trophy, looked up to
      st.loc = 'arena'; st.night = 1; st.crates = 0; st.tv = true; st.noAud = true; st.trophy = {who: 'efren', k: 1};
      Pp.push(P('efren', [XS + 0.2, 0, 1.2], {act: 'present', expr: 'proud', gaze: 'cam'}));
      break; }
  }
  autoGaze(Pp, []);
  return st;
}
