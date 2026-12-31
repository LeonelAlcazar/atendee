import { encode as encodeQr } from 'uqr';
import { encode as encodePng } from 'fast-png';

// Draw whole modules, including the white quiet zone, directly into a PNG.
// Canvas readback may be blank or altered by browser privacy protections.
export function whatsappQrPng(link: string) {
  const { data: modules, size } = encodeQr(link, { border: 4, ecc: 'M' });
  const scale = Math.ceil(960 / size);
  const width = size * scale;
  const data = new Uint8Array(width * width);
  for (let y = 0; y < width; y++) {
    const row = modules[Math.floor(y / scale)];
    for (let x = 0; x < size; x++) {
      const start = y * width + x * scale;
      data.fill(row[x] ? 0 : 255, start, start + scale);
    }
  }
  return encodePng({ width, height: width, channels: 1, depth: 8, data });
}
