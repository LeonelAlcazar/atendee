function argentinaMobile(digits: string, explicitCountry: boolean): string | null {
  if (explicitCountry && !digits.startsWith('54')) return null;

  let national = digits.replace(/^54/, '').replace(/^[09]/, '');
  // Only a 12-digit domestic number has an extra 15 after its area code.
  // In a 10-digit number, even a 15 at that position belongs to the line.
  if (national.length === 12) {
    national = national.replace(/^(11|[23]\d{2,3})15/, (_, area: string) => area);
  }
  return /^(?:11\d{8}|[23]\d{9})$/.test(national) ? '549' + national : null;
}

export function makeWhatsAppLink(
  raw: string,
  message: string,
  mode: 'ar' | 'international',
): string | null {
  const number = raw.trim().replace(/[ \t\u00a0\u202f().-]/g, '');
  const digits = number.replace(/^(?:\+|00)/, '');
  if (!/^[0-9]+$/.test(digits)) return null;

  // International mode preserves the caller's complete number, including
  // significant zeros. This checks the format, not whether a line exists.
  const phone = mode === 'ar' ? argentinaMobile(digits, digits !== number) : digits;
  if (!phone || !/^[1-9]\d{6,14}$/.test(phone)) return null;

  const base = `https://wa.me/${phone}`;
  const text = message.trim();
  if (!text) return base;
  try {
    return `${base}?text=${encodeURIComponent(text)}`;
  } catch {
    // A truncated UTF-16 surrogate pair cannot be encoded as a URL component.
    return null;
  }
}
