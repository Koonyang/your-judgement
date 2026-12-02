import { describe, expect, it } from 'vitest';
import { PAN_MAX, SEATS, panX } from '../../src/scenes/seats';

describe('panX', () => {
  it('화자가 없으면 정면, 가운데면 0', () => {
    expect(panX(null)).toBe(0);
    expect(panX(SEATS.witness.x)).toBe(0);
  });
  it('좌우 화자 쪽으로, 최대치를 넘지 않는 정수', () => {
    expect(panX(SEATS.prosecutor.x)).toBeLessThan(0);
    expect(panX(SEATS.defendant.x)).toBeGreaterThan(0);
    for (const x of [-999, 0, 92, 566, 9999]) {
      const v = panX(x);
      expect(Number.isInteger(v)).toBe(true);
      expect(Math.abs(v)).toBeLessThanOrEqual(PAN_MAX);
    }
  });
});
