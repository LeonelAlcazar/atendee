import { decode } from 'fast-png';
import { encode } from 'uqr';
import { expect, it } from 'vitest';
import { whatsappQrPng } from './whatsapp-qr';
import { makeWhatsAppLink } from './whatsapp-link';

it.each(['', '¿Hay café & té? ☕', '漢'.repeat(180)])(
  'exports a square PNG matching every QR module including its margin (%#)',
  (message) => {
    const link = makeWhatsAppLink('0351 15 000 0000', message, 'ar')!;
    const { data, width, height, channels } = decode(whatsappQrPng(link));
    expect(width).toBeGreaterThanOrEqual(960);
    expect(height).toEqual(width);
    expect(channels).toBe(1);
    const { size, data: modules } = encode(link, { border: 4, ecc: 'M' });
    const scale = width / size;
    expect(Number.isInteger(scale)).toBe(true);
    expect(data[0]).toBe(255);
    expect(data[(4 * width + 4) * scale]).toBe(0);
    expect(data.every((value, i) => {
      const row = Math.floor(i / width / scale);
      const col = Math.floor((i % width) / scale);
      return value === (modules[row][col] ? 0 : 255);
    })).toBe(true);
  },
);
