import { qrDestination } from './qr-destination';
import { makeWhatsAppLink } from './whatsapp-link';

export const cardThemes = ['Bosque', 'Coral', 'Tinta'] as const;
export const cardLimits = { name: 36, company: 36, role: 38, email: 44, website: 44 } as const;

export type CardInput = {
  name: string;
  company: string;
  role: string;
  phone: string;
  mode: 'ar' | 'international';
  email: string;
  website: string;
  theme: (typeof cardThemes)[number];
  showQr: boolean;
};

export type BusinessCard = {
  title: string;
  company: string;
  role: string;
  phone: string;
  email: string;
  website: string;
  theme: CardInput['theme'];
  qr: string | null;
  vcard: string;
};

export type CardIssue = { field: keyof CardInput; error: string };

// Values are one line of text. Escape contact separators, then fold by
// UTF-8 bytes so the continuation never splits an accented letter or emoji.
const unsafe = /[\p{Cc}\p{Cs}\p{Bidi_Control}\u2028\u2029]/u;
const escapeText = (text: string) => text.replace(/[\\,;]/g, (match) => '\\' + match);
function fold(line: string) {
  const encoder = new TextEncoder();
  let bytes = 0;
  let output = '';
  for (const char of line) {
    const size = encoder.encode(char).length;
    if (bytes + size > 75) {
      output += '\r\n ';
      bytes = 1;
    }
    output += char;
    bytes += size;
  }
  return output;
}

export function makeBusinessCard(input: CardInput): BusinessCard | CardIssue {
  const name = input.name.trim();
  const company = input.company.trim();
  const role = input.role.trim();
  if (!name && !company) return { field: 'name', error: 'Escribí tu nombre o el de tu empresa.' };
  for (const field of ['name', 'company', 'role'] as const) {
    if (unsafe.test(input[field]) || input[field].trim().length > cardLimits[field]) {
      return { field, error: `Usá una sola línea de hasta ${cardLimits[field]} caracteres.` };
    }
  }

  const email = input.email.trim();
  if (!input.phone.trim() && !email) {
    return { field: 'phone', error: 'Agregá un WhatsApp o un correo para que puedan contactarte.' };
  }
  const whatsapp = makeWhatsAppLink(input.phone, '', input.mode);
  if (unsafe.test(input.phone) || (input.phone.trim() && !whatsapp)) {
    return { field: 'phone', error: input.mode === 'ar'
      ? 'Revisá el número argentino con su código de área.'
      : 'Ingresá el número completo con el código de país.' };
  }
  if (unsafe.test(input.email) || email.length > cardLimits.email ||
      (email && !/^[a-z\d_+%-]+(?:\.[a-z\d_+%-]+)*@(?:[a-z\d](?:[a-z\d-]*[a-z\d])?\.)+[a-z]{2,}$/i.test(email))) {
    return { field: 'email', error: 'Revisá el correo. Usá una dirección de hasta 44 caracteres.' };
  }

  const web = qrDestination(input.website);
  const website = web ? web.hostname + (web.pathname === '/' ? '' : web.pathname) : '';
  if (unsafe.test(input.website) || (input.website.trim() &&
      (!web || web.port || /[?#,;]/.test(web.href) || website.length > cardLimits.website))) {
    return { field: 'website', error: 'Usá un sitio de hasta 44 caracteres, sin parámetros ni secciones.' };
  }

  const title = name || company;
  const digits = whatsapp?.slice('https://wa.me/'.length) ?? '';
  const phone = digits && input.mode === 'ar' ? '+54 9 ' + digits.slice(3) : digits ? '+' + digits : '';
  const vcard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'FN:' + escapeText(title),
    'N:;' + escapeText(name) + ';;;',
    company && 'ORG:' + escapeText(company),
    role && 'TITLE:' + escapeText(role),
    digits && 'TEL;TYPE=CELL:+' + digits,
    email && 'EMAIL;TYPE=INTERNET:' + email,
    web && 'URL:' + web.href,
    'END:VCARD',
  ].filter((line): line is string => !!line).map(fold).join('\r\n') + '\r\n';

  return {
    title, company: name ? company : '', role, phone, email, website, theme: input.theme,
    qr: input.showQr ? whatsapp : null,
    vcard,
  };
}
