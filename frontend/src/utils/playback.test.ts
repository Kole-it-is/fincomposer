import { describe, expect, it } from 'vitest';
import { cycleRepeatMode, formatTime, pickNextTrackIndex } from './playback';

describe('playback utils', () => {
  it('formats seconds as m:ss', () => {
    expect(formatTime(0)).toBe('0:00');
    expect(formatTime(65)).toBe('1:05');
    expect(formatTime(243)).toBe('4:03');
  });

  it('picks next track sequentially and wraps when repeat is all', () => {
    expect(pickNextTrackIndex(0, false, 'all', 6, false)).toBe(1);
    expect(pickNextTrackIndex(5, false, 'all', 6, false)).toBe(0);
    expect(pickNextTrackIndex(5, false, 'off', 6, false)).toBe(-1);
    expect(pickNextTrackIndex(5, false, 'off', 6, true)).toBe(0);
  });

  it('cycles repeat mode off -> all -> one -> off', () => {
    expect(cycleRepeatMode('off')).toBe('all');
    expect(cycleRepeatMode('all')).toBe('one');
    expect(cycleRepeatMode('one')).toBe('off');
  });
});
