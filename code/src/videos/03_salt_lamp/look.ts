// "Ilaw na Tubig-Alat" light story: dark hut lit by a gasera -> the SALt lamp's cool white LED; mountain night / day; bright stage.
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import type {StoryLight} from '../../engine/render/Video';
import {stage, GASERA, LAMP, X0, XS, YLAMP} from './stage';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;
const mix = (a: string, b: string, t: number) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), Math.max(0, Math.min(1, t))).getHexString();
const lin = (a: number, b: number, t: number) => a + (b - a) * Math.max(0, Math.min(1, t));

export function LIGHT(f: number, _rt: number): StoryLight {
  const st = stage(f);
  if (st.loc === 'stage') return {bg: '#0c1020', amb: '#c8d0ff', ambI: 0.35, skyFill: '#8a9ad0', groundFill: '#2a2440', hemiI: 0.8, sun: '#fff0dc', sunI: 3.0, sunOff: [2, 9, 8], tint: '#ffffff',
    points: [{p: [XS, 3.5, 2.5], col: '#fff0dc', I: 8, d: 10}]};
  if (st.loc === 'mount') {
    if (st.night > 0.5) {
      const pts: {p: [number, number, number]; col: string; I: number; d: number}[] = [];
      if (st.yardLamp > 0) pts.push({p: [YLAMP[0], YLAMP[1] + 0.35, YLAMP[2] + 0.2], col: '#eaf4ff', I: 7 * st.yardLamp, d: 6});
      if (st.gaseraHand) pts.push({p: [X0 - 0.3, 1.0, 1.7], col: '#ffb054', I: 5, d: 5});
      return {bg: '#0a0f2e', amb: '#5a6aa8', ambI: 0.45, skyFill: '#4a5a98', groundFill: '#2a2030', hemiI: 0.9, sun: '#b0c0ff', sunI: 1.5, sunOff: [-6, 10, -8], tint: '#c4ccec', shadows: false, points: pts};
    }
    return {bg: '#8fc0ec', amb: '#ffffff', ambI: 0.3, skyFill: '#a9c4ee', groundFill: '#c9a983', hemiI: 1.0, sun: '#fff1da', sunI: 3.3, sunOff: [6, 10, 8], tint: '#ffffff'};
  }
  // hut work room
  if (st.night < 0.5) return {bg: '#f0c890', amb: '#fff0dc', ambI: 0.45, skyFill: '#bcd0f0', groundFill: '#c9a983', hemiI: 0.9, sun: '#ffd7a0', sunI: 2.6, sunOff: [-1.5, 5, -9], tint: '#fff6ea', shadows: true,
    points: [{p: [0.2, 1.9, 1.6], col: '#fff4e4', I: 1.2, d: 8}]};
  const L = st.lamp, E = st.led;
  const pts: {p: [number, number, number]; col: string; I: number; d: number}[] = [{p: [0.2, 1.9, 1.6], col: '#9aa8d8', I: 0.9, d: 8}];
  if (L > 0.02) pts.push({p: [GASERA[0], GASERA[1] + 0.3, GASERA[2] + 0.15], col: '#ffae52', I: 9 * L, d: 7});
  if (E > 0.02) pts.push({p: [LAMP[0], LAMP[1] + 0.45, LAMP[2] + 0.35], col: '#eef6ff', I: 4.5 * E, d: 7});
  const warm = L > 0.02 && E < 0.5;
  return {bg: '#0d1330', amb: mix('#4a5088', '#8a94c0', E), ambI: lin(0.45, 0.5, E), skyFill: mix('#3a4a80', '#a8b8e0', E), groundFill: '#3a2a20', hemiI: lin(0.5, 0.9, E),
    sun: '#9fb0ff', sunI: 0.5, sunOff: [-1.5, 5, -9], tint: E > 0.5 ? '#eef2fa' : warm ? '#f6d6ae' : '#b8c0e0', shadows: false, points: pts};
}
/** Pinoy look: each character's own skin tone (references/08). */
export const SKIN = 'look';
