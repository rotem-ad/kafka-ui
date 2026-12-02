import { textMatcher } from 'lib/textMatcher';

describe('textMatcher', () => {
  it('matches everything for an empty query', () => {
    expect(textMatcher('  ')('anything')).toBe(true);
  });

  it('ignores case', () => {
    expect(textMatcher('Orders')('cdc.orders.v1')).toBe(true);
    expect(textMatcher('orders')('CDC.ORDERS')).toBe(true);
  });

  it('uses a valid query as a regular expression', () => {
    const match = textMatcher('^orders\\.v[12]$');
    expect(match('orders.v1')).toBe(true);
    expect(match('orders.v3')).toBe(false);
    expect(match('old.orders.v1')).toBe(false);
  });

  it('falls back to plain text for an invalid regular expression', () => {
    const match = textMatcher('orders(');
    expect(match('orders(v1)')).toBe(true);
    expect(match('orders')).toBe(false);
  });

  it('does not match a missing value', () => {
    expect(textMatcher('a')(undefined)).toBe(false);
  });
});
