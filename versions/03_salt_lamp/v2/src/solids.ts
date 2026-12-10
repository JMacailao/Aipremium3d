// "Ilaw na Tubig-Alat" solids for the checkers (camera must not enter, people must not walk through) + gate waivers.
import {X0, XS, TBL, DULANG, BENCH, CH_A, CH_1, CH_2} from './stage';
type Box = [number, number, number, number, number, number, string];
const HUT: Box[] = [
  [-2.7, 2.7, 0, 2.1, -2.3, -2.16, 'hut back wall'], [2.56, 2.7, 0, 2.1, -2.2, 2.2, 'hut right wall'],
  [-2.7, -2.56, 0, 2.1, -2.2, -0.1, 'hut left wall A'], [-2.7, -2.56, 0, 2.1, 0.9, 2.2, 'hut left wall B'],
  [TBL[0] - 0.65, TBL[0] + 0.65, 0, 0.62, TBL[2] - 0.31, TBL[2] + 0.31, 'work table'], [DULANG[0] - 0.35, DULANG[0] + 0.35, 0, 0.41, DULANG[2] - 0.23, DULANG[2] + 0.23, 'dulang'],
  [-2.7, 2.7, 2.3, 3.4, -2.5, 2.5, 'hut roof'],
];
const huts: [number, number][] = [[X0 - 4.6, -5.2], [X0 + 3.6, -6.4], [X0 + 7.8, -2.2], [X0 - 8.6, -1.4], [X0 - 1.2, -9.5], [X0 + 10.5, -8]];
const EXT: Box[] = [...huts.map(([x, z], i) => [x - 1.4, x + 1.4, 0, 3.5, z - 1.3, z + 1.3, 'hut ' + i] as Box),
  [BENCH[0] - 0.45, BENCH[0] + 0.45, 0, 0.45, BENCH[2] - 0.18, BENCH[2] + 0.18, 'bench']];
const STG: Box[] = [[XS - 4.5, XS + 4.5, -0.6, 0, -2.5, 2.5, 'stage platform'], [XS - 4.2, XS + 4.2, 0.2, 3.8, -2.55, -2.4, 'stage backdrop'],
  [XS - 0.45, XS + 0.45, 0, 0.25, 0.0, 0.5, 'coffee table']];
export const SOLIDS: Box[] = [...HUT, ...EXT, ...STG];
/** people logic: chairs are sat in, the platform is the floor (not a wall) */
export const LOGIC_SOLIDS: Box[] = [...HUT, ...EXT].filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
void CH_A; void CH_1; void CH_2;
