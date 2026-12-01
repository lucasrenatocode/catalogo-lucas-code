import { describe, expect, it } from 'vitest';
import { formatBRL } from './format';

describe('formatBRL', () => {
  it('formata em reais', () => {
    expect(formatBRL(297).replace(/\s/g, ' ')).toBe('R$ 297,00');
  });
});
