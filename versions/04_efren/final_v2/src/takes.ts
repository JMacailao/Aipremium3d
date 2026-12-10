// "Ang Batang Nasa Kahon" camera: one continuous take per beat; pushes land on the noun / verb; cuts only at place / time changes.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {X0, XS, TB, TBH, TBA, CRATES, SIGN, BOARD} from './stage';
export const PROPS: Props = {
  table: [[TB[0], 0.55, TB[2]], [0.9, 0.12, 0.5]], crates: [[CRATES[0], 0.22, CRATES[2]], [0.2, 0.22, 0.15]],
  sign: [SIGN, [0.65, 0.25, 0.05]], board: [BOARD, [0.38, 0.48, 0.05]], hsign: [[X0 - 1.2, 1.85, -2.53], [0.8, 0.3, 0.05]],
  htable: [[TBH[0], 0.55, TBH[2]], [0.9, 0.12, 0.5]], magic: [[X0, 1.55, -0.5], [0.4, 0.26, 0.05]],
  arena: [[XS, 1.2, -1], [2.8, 1.2, 1.5]], atable: [[TBA[0], 0.55, TBA[2]], [0.9, 0.12, 0.5]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'close on the two crates, tilt up to the kid on them, then over the table as the ball drops on "maabot"', keys: [
    K(R.hook, 'prop:crates', 'MCU', 15, 5, 36, {push: 1.05}),
    K(T('hook', 'softdrinks'), ['efrenkid', 'prop:crates'], 'FS', 15, 8, 38, {move: 'arc', dur: 0.9}),
    K(T('hook', 'maabot'), ['efrenkid', 'prop:table'], 'MS', -10, 22, 40, {move: 'arc', dur: 0.7})]},
  {name: 'lucky', why: 'cut: day, the LUCKY 13 sign; pull back to the boy and his uncle, push to the uncle on "tiyuhin"', keys: [
    K(R.lucky, 'prop:sign', 'MCU', 0, 4, 36),
    K(T('lucky', 'efren'), ['efrenkid', 'tiyo'], 'FS', 10, 8, 40, {move: 'pullpush', dur: 1.0}),
    K(T('lucky', 'tiyuhin'), 'tiyo', 'MCU', -10, 4, 36, {move: 'arc', dur: 0.6})]},
  {name: 'sleep', why: 'cut: night, he sweeps; then asleep on the table', keys: [
    K(R.sleep, ['efrenkid', 'prop:table'], 'WS', 5, 12, 42),
    K(T('sleep', 'doon'), 'efrenkid', 'MCU', 10, 14, 36, {move: 'arc', dur: 0.9, push: 1.05})]},
  {name: 'practice', why: 'cut: morning, he shoots again; pull to the uncle naming him "Bata"', keys: [
    K(R.practice, ['efrenkid', 'prop:table'], 'MS', -15, 18, 40),
    K(T('practice', 'bata'), ['tiyo', 'efrenkid'], 'FS', 20, 6, 40, {move: 'arc', dur: 0.7})]},
  {name: 'doubt', why: 'the three men; travel to each speaker on his line', keys: [
    K(R.doubt, ['man', 'shopper2', 'magee'], 'FS', 0, 8, 40),
    K(T('doubt', 'ang'), 'man', 'MCU', 15, 4, 36, {move: 'arc', dur: 0.6}),
    K(T('doubt', 'bata'), 'shopper2', 'MCU', 0, 4, 36, {move: 'arc', dur: 0.6}),
    K(T('doubt', 'hindi'), 'magee', 'MCU', -15, 4, 36, {move: 'arc', dur: 0.6})]},
  {name: 'houston', why: 'cut: 1985 Houston, the neon sign; pull back as the stranger walks in past the locals', keys: [
    K(R.houston, 'prop:hsign', 'MCU', 0, 4, 36),
    K(T('houston', 'pumunta'), ['efren', 'rancher', 'youngman'], 'FS', 0, 8, 40, {move: 'pullpush', dur: 1.0}),
    K(T('houston', 'walang'), ['rancher', 'efren'], 'MS', 20, 6, 38, {move: 'arc', dur: 0.7})]},
  {name: 'alias', why: 'he points at the board; push in as CESAR MORALES pops', keys: [
    K(R.alias, ['efren', 'prop:board'], 'MS', 15, 6, 38),
    K(T('alias', 'cesar'), 'prop:board', 'MCU', 10, 4, 36, {move: 'dolly', dur: 0.6, push: 1.05})]},
  {name: 'win', why: 'game after game from above; the board turns gold on "kampeon"', keys: [
    K(R.win, ['efren', 'prop:htable'], 'MS', -15, 16, 40),
    K(T('win', 'isang', 2), 'prop:htable', 'MCU', 0, 32, 44, {move: 'arc', dur: 0.7}),
    K(T('win', 'kampeon'), 'prop:board', 'MCU', 0, 4, 36, {move: 'arc', dur: 0.6})]},
  {name: 'reveal', why: 'the locals stare at the board; the name flips to EFREN REYES', keys: [
    K(R.reveal, ['rancher', 'youngman'], 'MS', 0, 6, 40),
    K(T('reveal', 'efren'), ['efren', 'prop:board'], 'MS', 10, 6, 38, {move: 'arc', dur: 0.7})]},
  {name: 'magic', why: 'THE MAGICIAN card; then from above, the ball curves around into the pocket', keys: [
    K(R.magic, ['efren', 'prop:magic'], 'MS', 10, 6, 40),
    K(T('magic', 'bola'), 'prop:htable', 'MCU', 0, 26, 46, {move: 'arc', dur: 0.6})]},
  {name: 'world', why: 'cut: 1999 arena on TV, wide; in to the last ball, then the trophy', keys: [
    K(R.world, ['efren', 'preacher', 'prop:atable'], 'FS', 0, 10, 40),
    K(T('world', 'nanalo'), ['efren', 'prop:atable'], 'MS', -10, 12, 40, {move: 'arc', dur: 0.8}),
    K(T('world', 'buong'), 'efren', 'MCU', 0, 4, 36, {move: 'arc', dur: 0.7})]},
  {name: 'end', why: 'cut: the empty LUCKY 13, the two crates by the table', keys: [
    K(R.end, 'prop:crates', 'MCU', 20, 10, 36, {push: 1.08})]},
  {name: 'up', why: 'cut: low angle on the champion with the trophy, "tinitingala"', keys: [
    K(R.up, 'efren', 'MS', 0, -4, 40, {push: 1.05})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
