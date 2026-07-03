// Generates the extension icon set (PNG) with no external dependencies.
// A rounded indigo tile with a white "new tab" glyph. Run: node scripts/generate-icons.mjs
import { deflateSync } from "node:zlib";
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = resolve(__dirname, "../public/icons");
mkdirSync(OUT_DIR, { recursive: true });

const SIZES = [16, 32, 48, 128];

// Brand palette
const BG_TOP = [102, 126, 234]; // #667eea
const BG_BOTTOM = [118, 75, 162]; // #764ba2
const WHITE = [255, 255, 255];

function lerp(a, b, tVal) {
  return Math.round(a + (b - a) * tVal);
}

function crc32(buf) {
  let c = ~0;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
    }
  }
  return (~c) >>> 0;
}

function chunk(type, data) {
  const typeBuf = Buffer.from(type, "ascii");
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function encodePng(size, pixels) {
  // pixels: Uint8 RGBA array length size*size*4
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type RGBA
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0; // filter type 0
    pixels.copy(
      raw,
      y * (size * 4 + 1) + 1,
      y * size * 4,
      y * size * 4 + size * 4
    );
  }
  const idat = deflateSync(raw);
  return Buffer.concat([
    sig,
    chunk("IHDR", ihdr),
    chunk("IDAT", idat),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

function buildIcon(size) {
  const px = Buffer.alloc(size * size * 4);
  const radius = size * 0.22; // corner radius
  const cx = size / 2;
  const cy = size / 2;

  // Glyph: a rounded white square outline with a plus in the corner (new tab).
  const glyphInset = size * 0.28;
  const glyphR = size * 0.06;
  const stroke = Math.max(1, size * 0.06);

  const inCorner = (x, y) => {
    // rounded-rect corner mask for the tile
    const rx = Math.min(x, size - 1 - x);
    const ry = Math.min(y, size - 1 - y);
    if (rx < radius && ry < radius) {
      const dx = radius - rx;
      const dy = radius - ry;
      return dx * dx + dy * dy <= radius * radius;
    }
    return true;
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      if (!inCorner(x, y)) {
        px[i] = 0;
        px[i + 1] = 0;
        px[i + 2] = 0;
        px[i + 3] = 0;
        continue;
      }

      const tGrad = y / (size - 1);
      let r = lerp(BG_TOP[0], BG_BOTTOM[0], tGrad);
      let g = lerp(BG_TOP[1], BG_BOTTOM[1], tGrad);
      let b = lerp(BG_TOP[2], BG_BOTTOM[2], tGrad);

      // White rounded-square outline glyph
      const left = glyphInset;
      const right = size - glyphInset;
      const onVertical =
        (Math.abs(x - left) <= stroke || Math.abs(x - right) <= stroke) &&
        y >= left - glyphR &&
        y <= right + glyphR;
      const onHorizontal =
        (Math.abs(y - left) <= stroke || Math.abs(y - right) <= stroke) &&
        x >= left - glyphR &&
        x <= right + glyphR;

      // Plus sign in the middle
      const plusHalf = size * 0.12;
      const onPlus =
        (Math.abs(x - cx) <= stroke && Math.abs(y - cy) <= plusHalf) ||
        (Math.abs(y - cy) <= stroke && Math.abs(x - cx) <= plusHalf);

      if (onVertical || onHorizontal || onPlus) {
        r = WHITE[0];
        g = WHITE[1];
        b = WHITE[2];
      }

      px[i] = r;
      px[i + 1] = g;
      px[i + 2] = b;
      px[i + 3] = 255;
    }
  }
  return px;
}

for (const size of SIZES) {
  const png = encodePng(size, buildIcon(size));
  writeFileSync(resolve(OUT_DIR, `icon-${size}.png`), png);
  console.log(`wrote public/icons/icon-${size}.png`);
}
