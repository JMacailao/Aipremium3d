// "Ilaw na Tubig-Alat" set: nipa hut work room (origin), Kalinga mountain barrio (X0), conference stage (XS) + story props from the stage.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {HutInterior, Dulang, Banig, Gasera, Card, Sky, Moon, Ground, Grass, StiltHut, Palm, Fence, type V3} from '../../engine/kits/barrio/barrio';
import {SaltLamp, Glass, SaltJar, Stream, Phone, WorkTable, WallCard, KeroseneBottle, Mountains, Terraces, Trail, Stage as StageSet, Armchair, Audience,
  lampInlet, ideaTex, howTex, noTex, clockTex} from '../../engine/kits/salt/salt';
import {charPts} from '../../engine/camera/camera';
import {X0, XS, TBL, TH, LAMP, JAR, PHONE, PORT, DULANG, GASERA, CLOCK, DIAG, NOCARD, IDEA, BENCH, YLAMP, CH_A, CH_1, CH_2, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '03_salt_lamp/voice.wav', bed: '03_salt_lamp/sfx.wav'};   // set to '03_salt_lamp/voice.wav' / '03_salt_lamp/sfx.wav' after you make them (references/09)
export const useSetData = () => null;
type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const mix = (a: string, b: string, t: number) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), Math.max(0, Math.min(1, t))).getHexString();
const handOf = (st: Stage, who: string, f: number, cam: THREE.Vector3, vel: (THREE.Vector3 | null)[]): V3 | null => {
  const i = st.people.findIndex((p) => p.who === who); if (i < 0) return null; const q = charPts(st.people[i], f, cam, vel[i]).handR; return [q.x, q.y, q.z];
};

const Hut: React.FC<P> = ({f, st, cam}) => {
  const day = st.night < 0.5;
  const g = st.glass, inlet = lampInlet(LAMP);
  // glass lip (pour side) in world space: rotate the rim point (+x side) by the tilt
  const lip: V3 | null = g ? [g.p[0] + 0.042 * Math.cos(g.tilt) + 0.12 * Math.sin(g.tilt), g.p[1] + 0.12 * Math.cos(g.tilt) - 0.042 * Math.sin(g.tilt), g.p[2]] : null;
  return (<group>
    <HutInterior win={day ? '#f2e6c8' : '#1b2550'} door={day ? '#e8d8b0' : '#141a38'} moon={day ? 0 : 1} night={day ? 0 : 1} cam={cam} />
    <Banig p={[-1.3, 0, -0.6]} w={1.6} d={1.1} />
    <Dulang p={DULANG} w={0.7} d={0.45} />
    <Gasera p={GASERA} k={st.lamp} f={f} cam={cam} />
    <WorkTable p={TBL} w={1.3} d={0.62} h={TH} />
    <SaltJar p={JAR} />
    <SaltLamp p={LAMP} water={st.water} on={st.led} k={st.lampK} f={f} />
    {g && <Glass p={g.p} tilt={g.tilt} water={g.water} salt={g.salt} />}
    {lip && st.pour > 0 && <Stream a={lip} b={inlet} k={st.pour} />}
    {st.saltFall > 0 && g && <Stream a={[JAR[0] + 0.02, TH + 0.26, JAR[2] + 0.1]} b={[g.p[0], g.p[1] + 0.1, g.p[2]]} k={1} salt f={f} />}
    {st.phone > 0 && <Phone p={PHONE} port={PORT} charge={st.phone} />}
    {st.clock2 && <WallCard p={CLOCK} w={0.42} h={0.546} t={clockTex(st.clock2.label, st.clock2.hand)} />}
    {st.diagram > 0.01 && <Card p={DIAG} w={0.56} h={0.64} t={howTex(st.diagStep)} cam={cam} k={st.diagram} />}
    {st.noK > 0.01 && <Card p={NOCARD} w={0.56} h={0.46} t={noTex(st.noN)} cam={cam} k={st.noK} />}
    {st.idea > 0.01 && <Card p={IDEA} w={0.64} h={0.42} t={ideaTex()} cam={cam} k={st.idea} />}
  </group>);
};

const HUTS: [V3, number, number][] = [[[X0 - 4.6, 0, -5.2], 0.3, 0.9], [[X0 + 3.6, 0, -6.4], -0.2, 0.6], [[X0 + 7.8, 0, -2.2], -0.7, 0.8], [[X0 - 8.6, 0, -1.4], 0.6, 0.5],
  [[X0 - 1.2, 0, -9.5], 0.1, 0.7], [[X0 + 10.5, 0, -8], -0.4, 0.4]];
const PALMS: [V3, number, number, number][] = [[[X0 - 2.4, 0, -7.6], 5.4, 0.3, 0.4], [[X0 + 6.4, 0, -9.6], 5.0, 0.35, 2.4], [[X0 - 11, 0, 2.5], 5.2, 0.3, 1.0], [[X0 + 9.5, 0, 3.5], 5.6, 0.3, 3.0]];
const TRAIL: V3[] = [[X0 + 9, 0, -7], [X0 + 5.5, 0, -3.5], [X0 + 2.0, 0, 0.0], [X0 - 1.2, 0, 3.4], [X0 - 3, 0, 8]];
const Mount: React.FC<P> = ({f, st, cam, vel}) => {
  const night = st.night > 0.5;
  const gas = st.gaseraHand ? handOf(st, st.gaseraHand, f, cam, vel) : null;
  const bot = st.bottle ? handOf(st, st.bottle, f, cam, vel) : null;
  return (<group>
    <Sky night={st.night} at={[cam.x, 0, cam.z]} />
    {night && <Moon p={[X0 - 25, 26, -60]} cam={cam} />}
    <Mountains at={[X0, 0, -6]} night={st.night} />
    <Ground at={[X0, 0, 0]} />
    <Terraces p={[X0 - 4, 0, -11.5]} w={26} n={7} night={st.night} />
    <Terraces p={[X0 + 13, 0, -4]} w={10} n={6} ry={-1.2} night={st.night} />
    <Grass p={[X0 - 6, 0, 1]} w={6} d={5} /><Grass p={[X0 + 6.5, 0, 2]} w={5} d={6} />
    <Trail pts={TRAIL} />
    {HUTS.map(([p, ry, lit], i) => <StiltHut key={i} p={p} ry={ry} lit={st.hutsLed > 0.02 ? st.hutsLed : night ? lit * st.hutsLit : 0}
      litCol={st.hutsLed > 0.02 ? '#eaf6ff' : '#ffb85a'} glowCol={st.hutsLed > 0.02 ? '235,245,255' : undefined} />)}
    {PALMS.map(([p, h, lean, ry], i) => <Palm key={i} p={p} h={h} lean={lean} ry={ry} />)}
    <Fence a={[X0 - 4.2, 0, -1.2]} b={[X0 - 1.6, 0, -1.6]} n={10} /><Fence a={[X0 + 2.4, 0, -1.6]} b={[X0 + 5.0, 0, -1.2]} n={10} />
    {/* bamboo bench + the lit lamp on it */}
    <group position={BENCH}>{[[-0.35, -0.12], [0.35, -0.12], [-0.35, 0.12], [0.35, 0.12]].map(([x, z], i) => <mesh key={i} position={[x, 0.21, z]}><cylinderGeometry args={[0.025, 0.025, 0.42, 8]} /><meshToonMaterial color="#9a6a3a" /></mesh>)}
      <mesh position={[0, 0.43, 0]} castShadow receiveShadow><boxGeometry args={[0.9, 0.04, 0.36]} /><meshToonMaterial color="#c9a45e" /></mesh></group>
    {st.yardLamp > 0 && <SaltLamp p={YLAMP} water={1} on={st.yardLamp} f={f} />}
    {gas && <Gasera p={[gas[0], gas[1] - 0.06, gas[2]]} k={1} f={f} cam={cam} />}
    {bot && <KeroseneBottle p={[bot[0], bot[1] - 0.2, bot[2]]} />}
  </group>);
};

const StageLoc: React.FC<P> = ({f}) => (<group>
  <mesh position={[XS, 3, 0]} scale={[60, 30, 60]}><sphereGeometry args={[1, 16, 8]} /><meshBasicMaterial color="#0c1020" side={THREE.BackSide} /></mesh>
  <StageSet p={[XS, 0, 0]} f={f} />
  <Armchair p={CH_A} c="#f4ead6" /><Armchair p={CH_1} ry={2.3} c="#f4ead6" /><Armchair p={CH_2} ry={-2.3} c="#f4ead6" />
  <Audience p={[XS, -0.6, 3.4]} rows={3} n={12} />
</group>);

export const SetBefore: React.FC<P> = (p) => (p.st.loc === 'hut' ? <Hut {...p} /> : p.st.loc === 'mount' ? <Mount {...p} /> : <StageLoc {...p} />);
export const SetAfter: React.FC<P> = () => null;
void mix;
