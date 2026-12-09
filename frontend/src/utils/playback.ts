import type { RepeatMode } from '../types';

export function formatTime(sec: number): string {
  return Math.floor(sec / 60) + ':' + String(Math.floor(sec % 60)).padStart(2, '0');
}

export function pickNextTrackIndex(
  cur: number,
  shuffle: boolean,
  repeat: RepeatMode,
  len: number,
  manual: boolean,
): number {
  if (len <= 0) return -1;
  if (shuffle && len > 1) {
    let r = Math.floor(Math.random() * len);
    if (r === cur) {
      r = (cur + 1 + Math.floor(Math.random() * (len - 1))) % len;
    }
    return r;
  }
  if (!manual && repeat === 'off' && cur === len - 1) return -1;
  return (cur + 1) % len;
}

export function cycleRepeatMode(current: RepeatMode): RepeatMode {
  const order: RepeatMode[] = ['off', 'all', 'one'];
  return order[(order.indexOf(current) + 1) % order.length];
}

export function buildGearPath(cx: number, cy: number, n: number, ro: number, ri: number): string {
  let p = '';
  const st = (Math.PI * 2) / n;
  for (let i = 0; i < n; i++) {
    const pts: Array<[number, number]> = [
      [-0.34, ri],
      [-0.2, ro],
      [0.2, ro],
      [0.34, ri],
    ];
    pts.forEach(([k, r], j) => {
      const a = i * st + k * st;
      p +=
        (i === 0 && j === 0 ? 'M' : 'L') +
        (cx + r * Math.cos(a)).toFixed(1) +
        ' ' +
        (cy + r * Math.sin(a)).toFixed(1);
    });
  }
  return p + 'Z';
}

export function buildSpokesPath(): string {
  let spokes = '';
  for (let k = 0; k < 4; k++) {
    const a = (k * Math.PI) / 2 + Math.PI / 4;
    spokes +=
      'M' +
      (100 + 17 * Math.cos(a)).toFixed(1) +
      ' ' +
      (100 + 17 * Math.sin(a)).toFixed(1) +
      'L' +
      (100 + 54 * Math.cos(a)).toFixed(1) +
      ' ' +
      (100 + 54 * Math.sin(a)).toFixed(1);
  }
  return spokes;
}
