import { describe, it, expect } from 'vitest';
import { formatShare } from './format-share';

describe('formatShare', () => {
  it.each([
    [0, '0%'],
    [0.003, '0,3%'],
    [-0.003, '0,3%'],
    [0.009, '0,9%'],
    [0.01, '1%'],
    [0.077, '8%'],
    [1.067, '107%'],
  ])('%s: %s', (share, text) => {
    expect(formatShare(share)).toBe(text);
  });
});
