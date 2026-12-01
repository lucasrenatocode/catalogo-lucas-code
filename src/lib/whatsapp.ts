import { CONTACT } from './config';

/** Abre o WhatsApp da lyber com a mensagem preenchida (quem envia é o visitante). */
export function whatsappLink(message?: string, number: string = CONTACT.whatsappNumber): string {
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const GENERAL_WHATSAPP_MESSAGE = 'Olá! Vim pelo site da lyber e gostaria de mais informações.';

export function productWhatsAppMessage(name: string): string {
  return `Olá! Tenho interesse em: ${name}.`;
}
