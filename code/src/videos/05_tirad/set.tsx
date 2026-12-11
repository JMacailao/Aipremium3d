// "Hindi Siya Umatras" set: the pass (origin), the ridge trail (X0), the town of today (XS) + story props driven by the stage.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Card} from '../../engine/kits/barrio/barrio';
import {Pass, Ridge, Town, StoneWall, Rifle, Hat, Sky, Puff, mapTex, type V3} from '../../engine/kits/tirad/tirad';
import {charPts} from '../../engine/camera/camera';
import {X0, XS, WALL, HAT, MAP, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '05_tirad/voice.wav', bed: '05_tirad/sfx.wav'};
export const useSetData = () => null;
type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const skyOf = (tone: number): [string, string] => tone > 0.5 ? ['#3a3a7a', '#f2a060'] : ['#6f9fd8', '#e8eef4'];
const PassLoc: React.FC<P> = ({f, st, cam, vel}) => {
  const [top, bot] = skyOf(st.tone);
  const rifles = st.rifles.map((r, k) => { const i = st.people.findIndex((p) => p.who === r.who); if (i < 0) return null;
    const h = charPts(st.people[i], f, cam, vel[i]).handR, d = new THREE.Vector3(0.1 * (k - 1), -0.08, 1).normalize();
    return <Rifle key={k} hand={[h.x, h.y, h.z]} dir={[d.x, d.y, d.z]} flash={r.flash} />; });
  return (<group>
    <Sky at={[cam.x, 0, cam.z]} top={top} bot={bot} />
    <Pass p={[0, 0, 0]} tone={st.tone} f={f} mist={st.mist} />
    <StoneWall p={WALL} k={st.wall} />
    {rifles}
    {st.hat > 0 && <><Hat p={HAT} /><Puff p={[0.6, 0.5, 0.4]} s={1.6} op={0.5} /><Puff p={[-0.7, 0.7, 0.2]} s={1.9} op={0.4} /></>}
  </group>);
};
const RidgeLoc: React.FC<P> = ({f, st, cam}) => (<group>
  <Sky at={[cam.x, 0, cam.z]} top="#6f9fd8" bot="#e8eef4" />
  <Ridge p={[X0, 0, 0]} f={f} />
  {st.map > 0.01 && <Card p={MAP} w={0.62} h={0.8} t={mapTex(st.mapK)} cam={cam} k={st.map} />}
</group>);
const TownLoc: React.FC<P> = ({st, cam}) => (<group>
  <Sky at={[cam.x, 0, cam.z]} top="#4a86d8" bot="#e8eff4" />
  <Town p={[XS, 0, 0]} sign={st.sign} gate={st.gate} />
</group>);
export const SetBefore: React.FC<P> = (p) => (p.st.loc === 'pass' ? <PassLoc {...p} /> : p.st.loc === 'ridge' ? <RidgeLoc {...p} /> : <TownLoc {...p} />);
export const SetAfter: React.FC<P> = () => null;
void XS; void ({} as V3);
