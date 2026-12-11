// "Hindi Siya Umatras" camera: one continuous take per beat; pushes land on the noun / verb; cuts only at place / time changes.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {X0, XS, WALL, HAT, MAP} from './stage';
export const PROPS: Props = {
  wall: [[WALL[0], 0.35, WALL[2]], [1.3, 0.3, 0.2]], hat: [HAT, [0.25, 0.12, 0.25]], map: [MAP, [0.31, 0.4, 0.05]],
  trail: [[0, 0.8, 4.5], [1.2, 0.8, 1.5]], sign: [[XS - 1.9, 1.35, 1.2], [0.8, 0.35, 0.1]], gate: [[XS, 2.0, -3.5], [2.0, 1.2, 0.3]],
  ridge: [[X0 - 1.5, 1.2, -4], [2.5, 1.2, 2]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'close on the young general; pull back on "animnapung" to show how few they are', keys: [
    K(R.hook, 'goyo', 'MCU', 10, 4, 36, {push: 1.04}),
    K(T('hook', 'animnapung'), ['goyo', 'kawal1', 'kawal2', 'prop:wall'], 'FS', 0, 10, 40, {move: 'pullpush', dur: 1.0})]},
  {name: 'general', why: 'push in on the general', keys: [
    K(R.general, ['goyo', 'kawal1'], 'MS', -15, 6, 38),
    K(T('general', 'pinakabatang'), 'goyo', 'MCU', -5, 4, 36, {move: 'arc', dur: 0.8, push: 1.05})]},
  {name: 'chase', why: 'cut: the ridge; Aguinaldo and escort climb, the map draws the route, the Americans appear below', keys: [
    K(R.chase, ['aguinaldo', 'kawal1'], 'FS', 15, 10, 40),
    K(T('chase', 'aguinaldo'), ['aguinaldo', 'prop:map'], 'MS', 20, 6, 40, {move: 'arc', dur: 0.8}),
    K(T('chase', 'ilocos'), 'prop:map', 'MCU', 10, 4, 36, {move: 'dolly', dur: 0.6, push: 1.05})]},
  {name: 'order', why: 'cut: the pass; he points down the trail on "harangan"', keys: [
    K(R.order, ['goyo', 'kawal1', 'kawal2'], 'FS', -10, 8, 40),
    K(T('order', 'harangan'), 'goyo', 'MCU', -15, 4, 36, {move: 'arc', dur: 0.8})]},
  {name: 'doubt', why: 'the enemy below, one line each', keys: [
    K(R.doubt, ['amer1', 'amer2', 'cop'], 'FS', 0, 8, 40),
    K(T('doubt', 'bata'), 'amer1', 'MCU', 15, 4, 36, {move: 'arc', dur: 0.6}),
    K(T('doubt', 'ilang'), 'amer2', 'MCU', -10, 4, 36, {move: 'arc', dur: 0.6}),
    K(T('doubt', 'kulang'), 'cop', 'MCU', 5, 4, 36, {move: 'arc', dur: 0.6})]},
  {name: 'wall', why: 'cut: the barricade grows stone by stone; push on "bato"', keys: [
    K(R.wall, ['goyo', 'kawal1', 'kawal2', 'prop:wall'], 'FS', 0, 14, 40),
    K(T('wall', 'bato'), 'prop:wall', 'MCU', 10, 18, 40, {move: 'arc', dur: 0.8, push: 1.04})]},
  {name: 'fight', why: 'shots along the wall: travel from rifle to rifle; push on the general for "Hindi sila umatras"', keys: [
    K(R.fight, ['kawal1', 'kawal2', 'goyo', 'prop:wall'], 'FS', 35, 8, 40),
    K(T('fight', 'isa', 1), ['kawal2', 'goyo'], 'MS', 30, 6, 38, {move: 'arc', dur: 0.5}),
    K(T('fight', 'hindi'), 'goyo', 'MCU', 10, 4, 36, {move: 'arc', dur: 0.6, push: 1.06})]},
  {name: 'flank', why: 'cut behind them: two figures come down through the mist', keys: [
    K(R.flank, ['amer1', 'amer2'], 'FS', 180, 10, 40, {push: 1.05})]},
  {name: 'fall', why: 'cut: only his hat on the stones, mist; slow push', keys: [
    K(R.fall, 'prop:hat', 'MCU', 20, 25, 36, {push: 1.08})]},
  {name: 'escape', why: 'cut: far up the ridge, Aguinaldo walks on; crane up to the mountains', keys: [
    K(R.escape, ['aguinaldo', 'kawal1'], 'FS', 10, 8, 40),
    K(T('escape', 'nakalayo'), 'prop:ridge', 'WS', 0, 14, 40, {move: 'pullpush', dur: 1.0})]},
  {name: 'honor', why: 'cut: today; the town sign on "bayan", the camp gate on "kampo"', keys: [
    K(R.honor, 'prop:sign', 'MS', 15, 6, 40),
    K(T('honor', 'kampo'), 'prop:gate', 'MS', 0, 4, 40, {move: 'pullpush', dur: 0.9})]},
  {name: 'end', why: 'cut: sunset at the wall; he stands there, push in on "Hindi siya umatras"', keys: [
    K(R.end, ['goyo', 'prop:wall'], 'FS', 10, 6, 40),
    K(T('end', 'hindi'), 'goyo', 'MCU', 5, 2, 36, {move: 'dolly', dur: 0.9, push: 1.05})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
