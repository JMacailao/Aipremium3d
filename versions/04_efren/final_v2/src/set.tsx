// "Ang Batang Nasa Kahon" set: Manila pool hall (origin), Houston pool hall (X0), 1999 arena (XS) + story props driven by the stage.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Card} from '../../engine/kits/barrio/barrio';
import {Audience} from '../../engine/kits/salt/salt';
import {Hall, Arena, PoolTable, Cue, Crates, PendantLamp, CueRack, Trophy, TvCamera, WallCard, Pole, signTex, bracketTex, magicTex, TH, type V3} from '../../engine/kits/pool/pool';
import {charPts} from '../../engine/camera/camera';
import {X0, XS, TB, TBH, TBA, CRATES, SIGN, BOARD, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '04_efren/voice.wav', bed: '04_efren/sfx.wav'};
export const useSetData = () => null;
type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const handOf = (st: Stage, who: string, f: number, cam: THREE.Vector3, vel: (THREE.Vector3 | null)[]): V3 | null => {
  const i = st.people.findIndex((p) => p.who === who); if (i < 0) return null; const q = charPts(st.people[i], f, cam, vel[i]).handR; return [q.x, q.y, q.z];
};
/** cue from the holder's hand through to the tip at the cue ball (pulled back by `back`) */
const CueAt: React.FC<{st: Stage; f: number; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]}> = ({st, f, cam, vel}) => {
  if (!st.cue) return null; const h = handOf(st, st.cue.who, f, cam, vel); if (!h) return null;
  const t = st.cue.tip, d = new THREE.Vector3(t[0] - h[0], t[1] - h[1], t[2] - h[2]).normalize();
  const tip: V3 = [t[0] - d.x * st.cue.back, t[1] - d.y * st.cue.back, t[2] - d.z * st.cue.back];
  const butt: V3 = [h[0] - d.x * 0.35, h[1] - d.y * 0.35 + 0.02, h[2] - d.z * 0.35];
  return <Cue a={butt} b={tip} />;
};
const Manila: React.FC<P> = ({f, st, cam, vel}) => {
  let broom: V3 | null = null; if (st.broom) broom = handOf(st, st.broom, f, cam, vel);
  return (<group>
    <Hall p={[0, 0, 0]} night={st.night} />
    <WallCard p={SIGN} w={1.3} h={0.46} t={signTex('LUCKY 13', 'BILYARAN')} glow />
    <CueRack p={[1.9, 0.8, -2.5]} />
    <PoolTable p={TB} balls={st.balls} />
    {st.crates > 0 && <Crates p={CRATES} n={st.crates} />}
    <Crates p={[2.6, 0, -1.9]} n={3} ry={0.3} /><Crates p={[2.2, 0, -2.2]} n={1} ry={-0.2} />
    <PendantLamp p={[-0.4, 1.55, TB[2]]} on={st.lamps} /><PendantLamp p={[0.4, 1.55, TB[2]]} on={st.lamps} />
    <CueAt st={st} f={f} cam={cam} vel={vel} />
    {broom && <Pole a={broom} b={[broom[0] + 0.25, 0.03, broom[2] + 0.12]} r={0.012} m={new THREE.MeshToonMaterial({color: '#c9a45e'})} />}
  </group>);
};
const Houston: React.FC<P> = ({f, st, cam, vel}) => (<group>
  <Hall p={[X0, 0, 0]} night={0} brick win="#f2c890" />
  <WallCard p={[X0 - 1.2, 1.85, -2.53]} w={1.6} h={0.56} t={signTex('9-BALL OPEN', 'HOUSTON · 1985', '#2a1030', '#ff5a8a', '#7ff0ff')} glow />
  {st.board && <><mesh position={[BOARD[0], BOARD[1], BOARD[2] - 0.02]}><boxGeometry args={[0.78, 0.98, 0.04]} /><meshToonMaterial color="#3a2418" /></mesh>
    <WallCard p={[BOARD[0], BOARD[1], BOARD[2] + 0.01]} w={0.7} h={0.9} t={bracketTex(st.board.name, st.board.win)} k={st.board.k} /></>}
  <PoolTable p={TBH} balls={st.balls} />
  <PendantLamp p={[X0 - 0.4, 1.55, TBH[2]]} c="#b2391f" /><PendantLamp p={[X0 + 0.4, 1.55, TBH[2]]} c="#b2391f" />
  <CueAt st={st} f={f} cam={cam} vel={vel} />
  {st.magic > 0.01 && <Card p={[X0, 1.55, TBH[2] + 0.2]} w={0.8} h={0.52} t={magicTex()} cam={cam} k={st.magic} />}
</group>);
const ArenaLoc: React.FC<P> = ({f, st, cam, vel}) => {
  let tro: V3 | null = null; if (st.trophy?.who) { const h = handOf(st, st.trophy.who, f, cam, vel); if (h) tro = [h[0], h[1] - 0.02, h[2] + 0.02]; }
  return (<group>
    <mesh position={[XS, 3, 0]} scale={[50, 25, 50]}><sphereGeometry args={[1, 16, 8]} /><meshBasicMaterial color="#080b16" side={THREE.BackSide} /></mesh>
    <Arena p={[XS, 0, 0]} f={f} banner={signTex('WORLD POOL CHAMPIONSHIP', '1999', '#14204a', '#f2b234', '#ffffff')} />
    <PoolTable p={TBA} balls={st.balls} />
    <CueAt st={st} f={f} cam={cam} vel={vel} />
    {st.tv && <TvCamera p={[XS + 2.3, 0, 1.6]} ry={-2.4} />}
    {!st.noAud && <Audience p={[XS, 0, 4.3]} rows={3} n={12} />}
    {tro && st.trophy && <Trophy p={tro} k={st.trophy.k} />}
  </group>);
};
export const SetBefore: React.FC<P> = (p) => (p.st.loc === 'hall' ? <Manila {...p} /> : p.st.loc === 'houston' ? <Houston {...p} /> : <ArenaLoc {...p} />);
export const SetAfter: React.FC<P> = () => null;
void TH; void TBA;
