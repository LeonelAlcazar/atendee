// A static QR contains the exact destination. Do not fetch the visitor's
// link or load a remote preview. Keep the encoded size suitable for printing.
export function qrDestination(raw: string): URL | null {
  const input = raw.trim();
  if (!input || /[\s\\\u0000-\u001f]/.test(input)) return null;
  if (/^[a-z][a-z\d+.-]*:/i.test(input) && !/^https?:\/\/[^/]/i.test(input)) return null;
  try {
    const url = new URL(/^https?:\/\//i.test(input) ? input : 'https://' + input);
    if (url.username || url.password || url.href.length > 1200) return null;
    const labels = url.hostname.split('.');
    if (labels.length < 2 || !labels.every((label) => /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i.test(label))) return null;
    return url;
  } catch {
    return null;
  }
}
