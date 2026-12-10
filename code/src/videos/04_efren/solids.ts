// "Ang Batang Nasa Kahon" solids for the checkers + gate waivers.
import {X0, XS, TB, TBH, TBA} from './stage';
import {TW, TD, HALL} from '../../engine/kits/pool/pool';
type Box = [number, number, number, number, number, number, string];
const room = (x: number, tag: string): Box[] => [[x - HALL.x, x + HALL.x, 0, HALL.h, -HALL.z - 0.1, -HALL.z + 0.05, tag + ' back wall'],
  [x - HALL.x - 0.1, x - HALL.x + 0.05, 0, HALL.h, -HALL.z, HALL.z, tag + ' left wall'], [x + HALL.x - 0.05, x + HALL.x + 0.1, 0, HALL.h, -HALL.z, HALL.z, tag + ' right wall'],
  [x - HALL.x, x + HALL.x, HALL.h, HALL.h + 0.2, -HALL.z, HALL.z, tag + ' ceiling']];
const table = (t: number[], tag: string): Box => [t[0] - TW / 2 - 0.12, t[0] + TW / 2 + 0.12, 0, 0.49, t[2] - TD / 2 - 0.12, t[2] + TD / 2 + 0.12, tag];
export const SOLIDS: Box[] = [...room(0, 'manila'), ...room(X0, 'houston'), table(TB, 'manila table'), table(TBH, 'houston table'), table(TBA, 'arena table'),
  [XS - 2.9, XS + 2.9, 0.85, 3.2, -3.1, -2.95, 'arena banner']];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
/** the kid stands on two softdrink crates (not on the floor) and sleeps sitting on the table: intended, not errors */
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'hook*', kind: 'FLOOR', why: 'the kid stands on two softdrink crates (0.40 m)'},
  {key: 'practice*', kind: 'FLOOR', why: 'the kid stands on two softdrink crates (0.40 m)'},
  {key: 'doubt*', kind: 'FLOOR', why: 'the kid stands on two softdrink crates (0.40 m)'},
  {key: 'sleep', kind: 'LOGIC', why: 'the kid sleeps sitting on the pool table (the story beat)'},
];
