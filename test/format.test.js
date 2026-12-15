import { describe, expect, it } from 'vitest';
import { formatDollars } from '../src/format.js';

describe('formatDollars', () => {
  it('adds the dollar sign, thousands separator and cents', () => {
    expect(formatDollars(1000)).toBe('$1,000.00');
  });

  it('rounds to whole cents', () => {
    expect(formatDollars(2.5099)).toBe('$2.51');
  });
});
