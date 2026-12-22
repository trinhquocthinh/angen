export type TetDropKind = 'mai' | 'dao' | 'shred';

export type TetDropConfig = {
  x: number;
  size: number;
  kind: TetDropKind;
  endY: number;
  dur: number;
  delay: number;
  sway: number;
  swayDur: number;
  swayDelay: number;
  op: number;
};

export type TetFireworkConfig = {
  left: string;
  top: string;
  size: number;
  dur: number;
  delay: number;
  pair: 'ab' | 'bc' | 'ca';
};

type DropTuple = readonly [
  x: number,
  size: number,
  kind: TetDropKind,
  endY: number,
  dur: number,
  delay: number,
  sway: number,
  swayDur: number,
  swayDelay: number,
  op: number,
];

function toDrops(items: readonly DropTuple[]): readonly TetDropConfig[] {
  return items.map(([x, size, kind, endY, dur, delay, sway, swayDur, swayDelay, op]) => ({
    x,
    size,
    kind,
    endY,
    dur,
    delay,
    sway,
    swayDur,
    swayDelay,
    op,
  }));
}

// Mảng cánh hoa mai, hoa đào & xác pháo cố định cho header desktop (14 hạt, không dùng Math.random).
export const DESKTOP_TET_DROPS = toDrops([
  [4.5, 11, 'mai', 114, 6.8, -1.1, 9, 3.3, -0.4, 0.9],
  [11.2, 8, 'shred', 108, 5.9, -3.4, 7, 2.8, -1.0, 0.84],
  [18.6, 12, 'dao', 118, 7.6, -5.0, 11, 3.8, -1.5, 0.88],
  [26.4, 10, 'mai', 112, 6.4, -2.2, 8, 3.1, -0.7, 0.86],
  [34.8, 9, 'dao', 116, 7.2, -4.3, 10, 3.5, -1.8, 0.84],
  [43.5, 8, 'shred', 110, 5.7, -0.8, 7, 2.7, -0.5, 0.82],
  [52.1, 12, 'mai', 118, 7.9, -3.1, 11, 3.9, -1.2, 0.88],
  [60.8, 10, 'dao', 114, 6.6, -5.6, 9, 3.2, -2.0, 0.86],
  [68.4, 9, 'mai', 112, 6.2, -1.9, 8, 3.0, -0.6, 0.85],
  [75.9, 8, 'shred', 108, 5.8, -4.1, 7, 2.9, -1.4, 0.84],
  [82.5, 12, 'dao', 118, 7.5, -2.6, 10, 3.7, -0.9, 0.9],
  [88.6, 10, 'mai', 114, 6.5, -5.2, 8, 3.2, -1.7, 0.88],
  [93.4, 11, 'dao', 116, 7.1, -1.4, 9, 3.4, -0.3, 0.9],
  [97.2, 8, 'shred', 110, 6.0, -3.8, 7, 2.8, -1.1, 0.84],
]);

// Mảng cánh hoa & xác pháo cố định cho thanh menu dưới di động (8 hạt, chừa khoảng nút +).
export const MOBILE_TET_DROPS = toDrops([
  [6, 10, 'mai', 118, 6.2, -0.9, 7, 3.0, -0.4, 0.88],
  [16, 8, 'shred', 112, 5.4, -3.1, 6, 2.6, -1.0, 0.84],
  [27, 11, 'dao', 120, 6.9, -4.6, 8, 3.4, -1.5, 0.88],
  [37, 9, 'mai', 114, 5.8, -1.8, 6, 2.8, -0.7, 0.84],
  [63, 9, 'dao', 114, 6.0, -3.9, 6, 2.9, -1.2, 0.84],
  [74, 11, 'mai', 120, 7.0, -1.2, 8, 3.5, -0.6, 0.88],
  [85, 8, 'shred', 112, 5.5, -2.7, 6, 2.7, -1.4, 0.84],
  [94, 10, 'dao', 118, 6.4, -4.9, 7, 3.1, -0.9, 0.88],
]);

export const DESKTOP_TET_FIREWORKS: readonly TetFireworkConfig[] = [
  { left: '15%', top: '-14px', size: 28, dur: 3.8, delay: 0, pair: 'ab' },
  { left: '44%', top: '-15px', size: 24, dur: 4.3, delay: -1.4, pair: 'bc' },
  { left: '72%', top: '-15px', size: 30, dur: 4.0, delay: -2.6, pair: 'ca' },
  { left: '87%', top: '-12px', size: 24, dur: 4.6, delay: -0.9, pair: 'ab' },
];

export const MOBILE_TET_FIREWORKS: readonly TetFireworkConfig[] = [
  { left: '5%', top: '-18px', size: 24, dur: 3.6, delay: 0, pair: 'ab' },
  { left: '87%', top: '-18px', size: 24, dur: 4.1, delay: -1.8, pair: 'bc' },
];

export const LOGIN_DESKTOP_TET_FIREWORKS: readonly TetFireworkConfig[] = [
  { left: '66%', top: '12px', size: 34, dur: 3.6, delay: 0, pair: 'ab' },
  { left: '80%', top: '68px', size: 26, dur: 4.2, delay: -1.6, pair: 'ca' },
  { left: '82%', top: '76%', size: 30, dur: 4.6, delay: -2.8, pair: 'bc' },
];

export const LOGIN_MOBILE_TET_FIREWORKS: readonly TetFireworkConfig[] = [
  { left: '12px', top: '14px', size: 28, dur: 3.6, delay: 0, pair: 'ab' },
  { left: 'calc(100% - 40px)', top: '16px', size: 28, dur: 4.1, delay: -1.7, pair: 'ca' },
];
