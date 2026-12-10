// "Ang Batang Nasa Kahon" light story: warm pendant lamps over green felt at night, morning window light, bright Houston day, spotlit 1999 arena.
import type {Tod} from '../../engine/look/look';
import type {StoryLight} from '../../engine/render/Video';
import {stage, TB, TBH, TBA} from './stage';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;
export function LIGHT(f: number, _rt: number): StoryLight {
  const st = stage(f);
  if (st.loc === 'arena') return {bg: '#080b16', amb: '#8a94c0', ambI: 0.35, skyFill: '#6a7ab0', groundFill: '#1a1a2a', hemiI: 0.6, sun: '#fff0dc', sunI: 2.2, sunOff: [0, 10, 3], tint: '#f4f0ff', shadows: true,
    points: [{p: [TBA[0], 2.6, TBA[2] + 0.4], col: '#fff2d8', I: 10 + 8 * st.flash, d: 8}]};
  const tb = st.loc === 'houston' ? TBH : TB, L = st.lamps;
  const lamps = [{p: [tb[0], 1.35, tb[2]] as [number, number, number], col: '#ffd890', I: 7 * L, d: 5}];
  if (st.night > 0.5) return {bg: '#0d1330', amb: '#6a5a88', ambI: 0.42, skyFill: '#5a5a98', groundFill: '#2a2030', hemiI: 0.55, sun: '#9fb0ff', sunI: 0.5, sunOff: [0, 6, -8], tint: '#f0d8c0', shadows: false, points: lamps};
  return {bg: '#f0c890', amb: '#fff0dc', ambI: 0.45, skyFill: '#bcd0f0', groundFill: '#c9a983', hemiI: 0.9, sun: '#fff1da', sunI: 2.4, sunOff: [0, 6, -9], tint: '#fff6ea', shadows: true,
    points: [...lamps, {p: [tb[0], 1.9, 1.8], col: '#fff4e4', I: 1.5, d: 8}]};
}
export const SKIN = 'look';
