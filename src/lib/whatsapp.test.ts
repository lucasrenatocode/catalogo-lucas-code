import { describe, expect, it } from 'vitest';
import { productWhatsAppMessage, whatsappLink } from './whatsapp';

describe('whatsapp', () => {
  it('abre o número informado com o texto codificado', () => {
    const msg = productWhatsAppMessage('Plano Pro');
    const link = whatsappLink(msg, '5511999999999');
    expect(link.startsWith('https://wa.me/5511999999999?text=')).toBe(true);
    expect(new URL(link).searchParams.get('text')).toBe('Olá! Tenho interesse em: Plano Pro.');
  });

  it('link sem mensagem é só o número', () => {
    expect(whatsappLink(undefined, '5511999999999')).toBe('https://wa.me/5511999999999');
  });
});
