import { describe, expect, it } from 'vitest';
import { CHART_Y_DOMAIN, niceStep } from '../chartTheme';

describe('niceStep', () => {
  it('rounds up to 1, 2, 2.5, 3 or 5 times a power of ten', () => {
    expect(niceStep(28.2)).toBe(30);
    expect(niceStep(44.4)).toBe(50);
    expect(niceStep(21)).toBe(25);
    expect(niceStep(0.27)).toBe(0.3);
    expect(niceStep(50)).toBe(50);
  });
});

describe('CHART_Y_DOMAIN', () => {
  const top = CHART_Y_DOMAIN[1];
  it('puts the top on the last of four even ticks', () => {
    expect(top(77)).toBe(90); // $0 / $30 / $60 / $90
    expect(top(121)).toBe(150); // $0 / $50 / $100 / $150
  });

  it('falls back to 1 with no data', () => {
    expect(top(0)).toBe(1);
  });
});
