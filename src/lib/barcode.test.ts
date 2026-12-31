import { decode } from 'fast-png';
import JsBarcode from 'jsbarcode';
import { describe, expect, it } from 'vitest';
import { barcodeLabel, barcodePng, maxCopies } from './barcode';

const input = { code: '00A_b.01-X', name: '', price: '', copies: '1' };

describe('barcodeLabel', () => {
  it('keeps the internal code unchanged and optional fields empty', () => {
    expect(barcodeLabel(input)).toEqual({
      ok: true,
      label: { code: '00A_b.01-X', name: '', price: null, copies: 1 },
    });
  });

  it('accepts the limits and Argentine price format, including zero', () => {
    const name = 'A'.repeat(64);
    const code = 'x'.repeat(24);
    expect(barcodeLabel({ code, name, price: '12.500,50', copies: String(maxCopies) }))
      .toEqual({ ok: true, label: { code, name, price: 12500.50, copies: maxCopies } });
    expect(barcodeLabel({ ...input, price: '0' })).toMatchObject({ ok: true, label: { price: 0 } });
  });

  it.each(['', 'a'.repeat(25), ' A1', 'A 1', 'A1\n', 'Café', 'A*B'])('rejects invalid codes %j', (code) => {
    expect(barcodeLabel({ ...input, code })).toMatchObject({ ok: false, field: 'code' });
    expect(() => barcodePng(code)).toThrow(RangeError);
  });

  it.each([
    { price: '-5' }, { price: '5,555' }, { name: 'A'.repeat(65) },
    { copies: '' }, { copies: '0' }, { copies: '1.5' }, { copies: '1e1' }, { copies: String(maxCopies + 1) },
  ])('rejects an invalid label field %o', (values) => {
    expect(barcodeLabel({ ...input, ...values })).toMatchObject({ ok: false, field: Object.keys(values)[0] });
  });
});

describe('barcodePng', () => {
  it.each(['A', '00012345', input.code, 'A'.repeat(24)])(
    'renders the complete CODE 128 pattern with white quiet zones for %s',
    (code) => {
      const output: { encodings?: { data: string }[] } = {};
      JsBarcode(output, code, { format: 'CODE128' });
      const bits = output.encodings![0].data;
      // Start B, A, checksum 34, stop.
      if (code === 'A') expect(bits).toBe('1101001000010100011000100010110001100011101011');
      const { data, width, height, channels } = decode(barcodePng(code));
      expect(channels).toBe(1);
      expect(width).toBeGreaterThanOrEqual(1200);
      const scale = width / (bits.length + 28);
      expect(Number.isInteger(scale)).toBe(true);
      const margin = 14 * scale;
      expect(data.every((pixel, i) => {
        const x = i % width;
        const y = Math.floor(i / width);
        const black = y >= 12 && y < height - 12 && bits[Math.floor((x - margin) / scale)] === '1';
        return pixel === (black ? 0 : 255);
      })).toBe(true);
    },
  );
});
