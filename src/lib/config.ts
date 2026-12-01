import { SITE } from '@/data/site';

const whatsappDigits = SITE.whatsapp.replace(/\D/g, '');
const instagramHandle = SITE.instagram.trim().replace(/^@/, '');

/** (11) 99999-8888 para números do Brasil (55 + DDD + celular); senão, +número. */
function displayPhone(digits: string): string {
  const m = /^55(\d{2})(9\d{4})(\d{4})$/.exec(digits);
  return m ? `(${m[1]}) ${m[2]}-${m[3]}` : digits ? `+${digits}` : '';
}

export const CONTACT = {
  whatsappNumber: whatsappDigits,
  hasWhatsApp: whatsappDigits.length >= 12,
  whatsappDisplay: displayPhone(whatsappDigits),
  instagramHandle,
  hasInstagram: instagramHandle.length > 0,
  instagramUrl: instagramHandle ? `https://www.instagram.com/${instagramHandle}` : '',
} as const;
