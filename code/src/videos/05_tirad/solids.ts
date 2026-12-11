// "Hindi Siya Umatras" solids for the checkers + gate waivers.
import {XS} from './stage';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [[-1.4, 1.4, 0, 0.55, -0.55, -0.25, 'stone wall'], [XS - 1.85, XS - 1.35, 0, 2.4, -3.75, -3.25, 'gate post L'], [XS + 1.35, XS + 1.85, 0, 2.4, -3.75, -3.25, 'gate post R']];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
