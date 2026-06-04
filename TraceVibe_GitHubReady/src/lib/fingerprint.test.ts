import { describe, expect, it } from 'vitest';
import { stableHash } from './fingerprint';

describe('stableHash', () => {
  it('returns a stable 8 character hash', () => {
    expect(stableHash('tracevibe')).toBe(stableHash('tracevibe'));
    expect(stableHash('tracevibe')).toHaveLength(8);
  });
  it('changes when input changes', () => {
    expect(stableHash('tracevibe')).not.toBe(stableHash('tracevibe2'));
  });
});
