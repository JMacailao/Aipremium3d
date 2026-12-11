// "Hindi Siya Umatras" light story: cool mountain morning in mist -> grey for the fall -> warm sunset at the end; bright day for today.
import type {Tod} from '../../engine/look/look';
import type {StoryLight} from '../../engine/render/Video';
import {stage} from './stage';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;
export function LIGHT(f: number, _rt: number): StoryLight {
  const st = stage(f);
  if (st.loc === 'town') return {bg: '#8fc0ec', amb: '#ffffff', ambI: 0.3, skyFill: '#a9c4ee', groundFill: '#9ab070', hemiI: 1.0, sun: '#fff1da', sunI: 3.3, sunOff: [6, 10, 8], tint: '#ffffff'};
  if (st.tone > 0.5) return {bg: '#f2a060', amb: '#ffd0a0', ambI: 0.35, skyFill: '#f2a070', groundFill: '#7a5a40', hemiI: 0.9, sun: '#ffb070', sunI: 2.8, sunOff: [-8, 4, -6], tint: '#ffe2c8', shadows: true};
  const grey = st.mist > 0.9 ? 1 : 0;
  return {bg: '#cfdbe6', amb: grey ? '#c8ccd4' : '#eef2f8', ambI: 0.4, skyFill: '#b8cce6', groundFill: '#8a7a54', hemiI: 0.95, sun: grey ? '#d8dce4' : '#fff4e0', sunI: grey ? 1.6 : 2.9, sunOff: [5, 9, 7],
    tint: grey ? '#d8dce6' : '#f8f6f0', shadows: !grey};
}
export const SKIN = 'look';
