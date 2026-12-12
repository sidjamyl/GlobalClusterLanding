import sharp from "sharp";

// A single asymmetric cloud, transparent along three edges, anchored at section joins.
const width = 900,
  height = 1800,
  step = 12;
const pixels = Buffer.alloc(width * height * 4);
const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
for (let y = 0; y < height; y += step) {
  for (let x = 0; x < width; x += step) {
    const u = x / width,
      v = y / height;
    const wave =
      0.46 + 0.05 * Math.sin(u * 6 + v * 5) + 0.028 * Math.cos(17 * v - 4 * u);
    const r = Math.hypot(u * 1.07, (v - wave) * 2.12);
    const density = Math.min(
      1,
      Math.max(0, 1.08 - r * 1.28 + 0.048 * Math.sin(v * 32 + u * 5)),
    );
    const threshold =
      (bayer[((y / step) % 4) * 4 + ((x / step) % 4)] + 0.5) / 16;
    const alpha =
      Math.min(1, Math.max(0, (density - threshold) * 5 + 0.36)) *
      Math.pow(density, 1.15);
    if (alpha === 0) continue;
    const gap = Math.round(step * (1 - density) * 0.36);
    for (let j = gap; j < step - gap; j++)
      for (let i = gap; i < step - gap; i++) {
        pixels.writeUInt32BE(
          0xff571a00 + Math.round(255 * alpha),
          ((y + j) * width + x + i) * 4,
        );
      }
  }
}
await sharp(pixels, { raw: { width, height, channels: 4 } })
  .png({ palette: true })
  .toFile("public/assets/studio/grain.png");
