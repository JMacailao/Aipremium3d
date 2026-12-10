// "Ilaw na Tubig-Alat" camera: one continuous take per beat; keys name a subject + size + angle, the engine solves the framing.
// Pushes land on the noun / verb; hard cuts only at location / time changes and the punchline.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {X0, XS, LAMP, TH, GASERA, CLOCK, DIAG, NOCARD, IDEA, PHONE, YLAMP, JAR, GLASS0} from './stage';
export const PROPS: Props = {
  lamp: [[LAMP[0], TH + 0.17, LAMP[2]], [0.12, 0.18, 0.1]], lamptop: [[LAMP[0] - 0.08, TH + 0.3, LAMP[2]], [0.16, 0.14, 0.1]],
  table: [[0.35, 0.8, -1.35], [0.6, 0.25, 0.3]], glassjar: [[(JAR[0] + GLASS0[0]) / 2, TH + 0.1, -1.33], [0.12, 0.12, 0.1]],
  gaserahut: [[GASERA[0], 0.55, GASERA[2]], [0.15, 0.18, 0.1]], clock: [CLOCK, [0.22, 0.3, 0.05]],
  diag: [DIAG, [0.29, 0.33, 0.05]], nocard: [NOCARD, [0.29, 0.24, 0.05]], idea: [IDEA, [0.33, 0.22, 0.05]],
  port: [[(LAMP[0] + PHONE[0]) / 2, TH + 0.1, -1.28], [0.24, 0.12, 0.12]],
  village: [[X0, 2.4, -5], [9, 2.4, 3]], terraces: [[X0 - 4, 2.2, -13], [8, 2.0, 3]],
  yardlamp: [[YLAMP[0], YLAMP[1] + 0.17, YLAMP[2]], [0.12, 0.18, 0.1]],
  stage: [[XS, 1.2, -0.6], [3.2, 1.2, 1.5]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'dark room, close on the glass over the lamp; pull back to Aisa as it lights up on "nagliwanag"', keys: [
    K(R.hook, 'prop:lamptop', 'MCU', 15, 16, 36, {push: 1.06}),
    K(T('hook', 'nagliwanag'), ['aisa', 'prop:lamp'], 'MS', 10, 8, 38, {move: 'arc', dur: 0.6})]},
  {name: 'gasera', why: 'cut: mountain barrio at night, wide; travel down to apo and his gasera on "gasera"', keys: [
    K(R.gasera, ['apo', 'bata'], 'WS', 0, 14, 40, {crane: -4}),
    K(T('gasera', 'gasera'), ['apo', 'bata'], 'MS', 10, 6, 36, {move: 'arc', dur: 0.9, push: 1.05})]},
  {name: 'walk', why: 'cut: day, the long walk down the trail; arc round them on "ilang oras"', keys: [
    K(R.walk, ['apo', 'bata'], 'FS', 0, 10, 40),
    K(T('walk', 'ilang'), ['apo', 'bata'], 'FS', -15, 14, 40, {move: 'arc', dur: 1.0})]},
  {name: 'aisa', why: 'cut: night, inside; she walks in, push in on her name', keys: [
    K(R.aisa, ['aisa', 'apo'], 'FS', 15, 8, 40),
    K(T('aisa', 'aisa'), 'aisa', 'MCU', 15, 4, 36, {move: 'arc', dur: 0.7, push: 1.05})]},
  {name: 'idea', why: 'she looks at the gasera; the idea bubble pops on "tubig", push on "asin"', keys: [
    K(R.idea, ['aisa', 'prop:gaserahut'], 'MS', 25, 6, 38),
    K(T('idea', 'tubig'), ['aisa', 'prop:idea'], 'MS', 10, 6, 40, {move: 'arc', dur: 0.7}),
    K(T('idea', 'asin'), ['aisa', 'prop:idea'], 'MS', 0, 4, 36, {move: 'dolly', dur: 0.5, push: 1.05})]},
  {name: 'doubt', why: 'cut: day yard; the camera travels to each doubter on his / her line', keys: [
    K(R.doubt, ['mang', 'lolo', 'aling'], 'FS', 0, 8, 38),
    K(T('doubt', 'imposible'), 'mang', 'MCU', 15, 4, 36, {move: 'arc', dur: 0.7}),
    K(T('doubt', 'laruan'), 'lolo', 'MCU', 0, 4, 36, {move: 'arc', dur: 0.6}),
    K(T('doubt', 'asin'), 'aling', 'MCU', -15, 4, 36, {move: 'arc', dur: 0.6})]},
  {name: 'build', why: 'cut: day, the work table; Raphael, then glass + salt, then the pour', keys: [
    K(R.build, ['aisa', 'raphael', 'prop:table'], 'MS', 0, 10, 40),
    K(T('build', 'raphael'), 'raphael', 'MCU', -15, 4, 36, {move: 'arc', dur: 0.7}),
    K(T('build', 'baso'), 'prop:glassjar', 'MCU', 10, 25, 36, {move: 'arc', dur: 0.7}),
    K(T('build', 'ibuhos'), 'prop:lamptop', 'MCU', 15, 15, 36, {move: 'arc', dur: 0.7, push: 1.06})]},
  {name: 'light', why: 'cut: night; the lit lamp and the wall clock running 1 min -> 8 h; pull back to the cheering pair', keys: [
    K(R.light, ['prop:lamp', 'prop:clock'], 'MS', 15, 8, 40),
    K(T('light', 'walong'), ['aisa', 'raphael', 'prop:lamp'], 'MS', 0, 10, 40, {move: 'arc', dur: 0.7})]},
  {name: 'glow', why: 'close on the lamp; push to the USB port and the charging phone', keys: [
    K(R.glow, 'prop:lamp', 'MCU', 10, 15, 36),
    K(T('glow', 'saksakan'), 'prop:port', 'MCU', 20, 35, 36, {move: 'arc', dur: 0.7, push: 1.08})]},
  {name: 'how', why: 'lamp -> cut-away card -> the WALANG list by the old gasera', keys: [
    K(R.how, ['prop:lamp', 'prop:diag'], 'MS', 0, 6, 40),
    K(T('how', 'tubigalat'), 'prop:diag', 'MCU', 0, 4, 36, {move: 'dolly', dur: 0.6}),
    K(T('how', 'walang'), 'prop:nocard', 'MCU', -10, 4, 36, {move: 'arc', dur: 0.7})]},
  {name: 'doubted', why: 'cut: night yard; the doubters staring at the lit lamp, slow push', keys: [
    K(R.doubted, ['mang', 'lolo', 'aling', 'prop:yardlamp'], 'MS', 0, 10, 40, {push: 1.06})]},
  {name: 'apec', why: 'cut: the stage in Manila, wide; travel in to Aisa on "Obama", widen on "Jack Ma"', keys: [
    K(R.apec, 'prop:stage', 'WS', 0, 10, 40),
    K(T('apec', 'entablado'), ['aisa', 'suit1', 'suit2'], 'FS', 0, 8, 40, {move: 'dolly', dur: 1.0}),
    K(T('apec', 'obama'), ['aisa', 'suit1'], 'MS', -20, 6, 38, {move: 'arc', dur: 0.8}),
    K(T('apec', 'jack'), ['aisa', 'suit1', 'suit2'], 'MS', 0, 6, 40, {move: 'arc', dur: 0.7, push: 1.04})]},
  {name: 'end', why: 'cut: night barrio; Aisa, apo and bata by the lamp, pull back to the whole glowing village on "ngayon"', keys: [
    K(R.end, ['aisa', 'apo', 'bata'], 'MS', 0, 6, 38),
    K(T('end', 'ngayon'), ['aisa', 'apo', 'bata', 'prop:yardlamp'], 'WS', 0, 16, 40, {move: 'pullpush', dur: 1.2})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
