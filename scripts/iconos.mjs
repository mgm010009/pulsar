// Dibuja los iconos de la app (un púlsar: núcleo brillante, anillo y onda de pulso) sin dependencias.
// Uso: node scripts/iconos.mjs  → public/icon-192.png, icon-512.png, apple-touch-icon.png
import { deflateSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';

const crcT = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
const crc = (b) => { let c = -1; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
const trozo = (tipo, datos) => { const l = Buffer.alloc(4); l.writeUInt32BE(datos.length); const t = Buffer.from(tipo); const c = Buffer.alloc(4); c.writeUInt32BE(crc(Buffer.concat([t, datos]))); return Buffer.concat([l, t, datos, c]); };
function png(w, h, px) {
  const raw = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) { raw[y * (w * 3 + 1)] = 0; for (let x = 0; x < w; x++) { const i = (y * w + x) * 3; raw.set(px.slice(i, i + 3), y * (w * 3 + 1) + 1 + x * 3); } }
  const ih = Buffer.alloc(13); ih.writeUInt32BE(w); ih.writeUInt32BE(h, 4); ih[8] = 8; ih[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), trozo('IHDR', ih), trozo('IDAT', deflateSync(raw)), trozo('IEND', Buffer.alloc(0))]);
}
const mezcla = (a, b, t) => a.map((x, i) => x + (b[i] - x) * Math.max(0, Math.min(1, t)));
// Onda de pulso: plana, un pico y vuelta a plana.
const onda = (u) => { const d = u - 0.5; return Math.abs(d) > 0.22 ? 0 : Math.sin((d / 0.22) * Math.PI * 2) * Math.exp(-Math.abs(d) * 9) * 0.55; };

function dibujar(t) {
  const px = new Uint8Array(t * t * 3); const S = 3; // supermuestreo
  for (let y = 0; y < t; y++) for (let x = 0; x < t; x++) {
    let acc = [0, 0, 0];
    for (let sy = 0; sy < S; sy++) for (let sx = 0; sx < S; sx++) {
      const u = (x + (sx + 0.5) / S) / t, v = (y + (sy + 0.5) / S) / t;
      const dx = u - 0.5, dy = v - 0.5, r = Math.hypot(dx, dy);
      // Fondo: negro azulado con brillo superior.
      let c = mezcla([4, 8, 20], [16, 36, 86], 1 - Math.hypot(dx, dy + 0.35) * 1.4);
      // Halo y anillo.
      c = mezcla(c, [47, 123, 255], Math.exp(-(((r - 0.3) / 0.06) ** 2)) * 0.5);
      c = mezcla(c, [140, 200, 255], Math.exp(-(((r - 0.3) / 0.012) ** 2)) * 0.9);
      // Onda de pulso horizontal que atraviesa el anillo.
      const yo = 0.5 - onda(u) * 0.5; const dist = Math.abs(v - yo);
      if (u > 0.12 && u < 0.88) { c = mezcla(c, [80, 160, 255], Math.exp(-((dist / 0.03) ** 2)) * 0.45); c = mezcla(c, [235, 245, 255], Math.exp(-((dist / 0.009) ** 2))); }
      // Núcleo.
      c = mezcla(c, [200, 235, 255], Math.exp(-((r / 0.05) ** 2)) * 0.9);
      acc = acc.map((a, i) => a + c[i]);
    }
    px.set(acc.map((a) => Math.round(a / (S * S))), (y * t + x) * 3);
  }
  return png(t, t, px);
}
for (const [n, t] of [['icon-192.png', 192], ['icon-512.png', 512], ['apple-touch-icon.png', 180]]) writeFileSync(new URL(`../public/${n}`, import.meta.url), dibujar(t));
console.log('Iconos generados');
