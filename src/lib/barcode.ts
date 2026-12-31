import { encode as encodePng } from 'fast-png';
import JsBarcode from 'jsbarcode';
import { parseAmount } from './tool-numbers';

const validCode = /^[A-Za-z0-9._-]{1,24}$/;
export const maxCopies = 50;
export type BarcodeInput = { code: string; name: string; price: string; copies: string };
export type BarcodeLabel = { code: string; name: string; price: number | null; copies: number };

export function barcodeLabel(input: BarcodeInput):
  | { ok: true; label: BarcodeLabel }
  | { ok: false; field: keyof BarcodeInput; error: string } {
  // Never trim, change case or truncate the identifier that a scanner will read.
  if (!validCode.test(input.code)) {
    return { ok: false, field: 'code', error: 'Usá de 1 a 24 letras de la A a la Z, números, puntos o guiones (- y _), sin espacios.' };
  }
  const name = input.name.trim();
  if (name.length > 64) {
    return { ok: false, field: 'name', error: 'Usá hasta 64 caracteres para el nombre del producto.' };
  }
  const price = input.price.trim() ? parseAmount(input.price) : null;
  if (input.price.trim() && price === null) {
    return { ok: false, field: 'price', error: 'Ingresá un precio en pesos con hasta dos decimales o dejalo vacío.' };
  }
  const copies = Number(input.copies);
  if (!/^\d+$/.test(input.copies) || copies < 1 || copies > maxCopies) {
    return { ok: false, field: 'copies', error: `Elegí entre 1 y ${maxCopies} copias.` };
  }
  return { ok: true, label: { code: input.code, name, price, copies } };
}

// JsBarcode's object renderer returns the exact CODE 128 modules, including
// start, checksum and stop. Draw at an integer scale, without a canvas.
export function barcodePng(code: string) {
  if (!validCode.test(code)) throw new RangeError('Invalid internal code');
  const output: { encodings?: { data: string }[] } = {};
  JsBarcode(output, code, { format: 'CODE128' });
  const bits = output.encodings![0].data;
  const quiet = 14;
  const modules = bits.length + quiet * 2;
  const scale = Math.ceil(1200 / modules);
  const width = modules * scale;
  const height = 360;
  const data = new Uint8Array(width * height).fill(255);
  const row = new Uint8Array(width).fill(255);
  for (let i = 0; i < bits.length; i++) {
    if (bits[i] === '1') {
      const start = (i + quiet) * scale;
      row.fill(0, start, start + scale);
    }
  }
  for (let y = 12; y < height - 12; y++) data.set(row, y * width);
  return encodePng({ width, height, channels: 1, depth: 8, data });
}
