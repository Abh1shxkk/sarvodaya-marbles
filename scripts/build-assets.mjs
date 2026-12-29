// Rebuilds /public imagery from the files recovered from the 2004 site (assets-source/).
// Run: node scripts/build-assets.mjs
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const SRC = "assets-source";
const OUT = "public";
const mk = (p) => fs.mkdirSync(path.dirname(p), { recursive: true });

// Stone swatches: 150x160 source with a baked-in caption and drop shadow.
// The stone itself is about 104px square; crop inside it and resample to 200px.
const families = { granite: 25, marble: 3, quartzite: 14, limestone: 10, sandstone: 20, slate: 20 };
for (const [family, count] of Object.entries(families)) {
  for (let i = 1; i <= count; i++) {
    const out = `${OUT}/stone/${family}/${i}.webp`;
    mk(out);
    await sharp(`${SRC}/images__${family}__${i}.jpg`)
      .extract({ left: 21, top: 29, width: 100, height: 100 })
      .resize(200, 200, { kernel: "lanczos3" })
      .webp({ quality: 88 })
      .toFile(out);
  }
}

// Decorative catalogue plates were photographed on white with a soft shadow.
// Turn the white ground into transparency (the exact inverse of a multiply blend),
// so pieces sit on any paper colour, then trim the empty margin.
const plates = { inlay: 22, mosaic: 20, tumble: 15 };
const plateSizes = {};
for (const [kind, count] of Object.entries(plates)) {
  for (let i = 1; i <= count; i++) {
    const src = `${SRC}/images__${kind}__${i}.jpg`;
    const m = await sharp(src).metadata();
    const top = m.height === 150 ? 26 : m.height === 100 ? 0 : 30;
    const { data, info } = await sharp(src)
      .extract({ left: 0, top, width: m.width, height: m.height - top })
      .resize(m.width * 2, null, { kernel: "lanczos3" })
      .removeAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    const rgba = Buffer.alloc(info.width * info.height * 4);
    for (let p = 0, q = 0; p < data.length; p += 3, q += 4) {
      const r = data[p], g = data[p + 1], b = data[p + 2];
      let alpha = 255 - Math.min(r, g, b);
      if (alpha < 10) alpha = 0; // JPEG noise in the white ground
      const un = (c) => (alpha === 0 ? 0 : Math.max(0, Math.min(255, Math.round(((c - (255 - alpha)) * 255) / alpha))));
      rgba[q] = un(r); rgba[q + 1] = un(g); rgba[q + 2] = un(b); rgba[q + 3] = alpha;
    }
    const out = `${OUT}/craft/${kind}/${i}.webp`;
    mk(out);
    const res = await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
      .trim({ threshold: 1 })
      .webp({ quality: 90, alphaQuality: 90 })
      .toFile(out);
    plateSizes[`${kind}/${i}`] = [res.width, res.height];
  }
}
fs.writeFileSync("src/content/craft-sizes.json", JSON.stringify(plateSizes));

// Project photographs: kept at their native size. They are small; the layout shows them small.
const photos = {
  "rajvilas-bath-1": "ppt__hotel__toilet__130.jpg",
  "rajvilas-bath-2": "rajvilasloo.jpg",
  "rajvilas-court": "ppt__hotel__exteriors__174.jpg",
  "amarvilas-lobby": "ppt__hotel__lobby__102.jpg",
  "amarvilas-terrace": "ppt__hotel__lobby__107.jpg",
  "amarvilas-exterior": "ppt__hotel__exteriors__amarvilasext.jpg",
  "udaivilas-floor-1": "ppt__hotel__lobby__144.jpg",
  "udaivilas-floor-2": "ppt__hotel__lobby__149.jpg",
  "udaivilas-exterior": "ppt__hotel__exteriors__udaililas.jpg",
  "trident-lobby": "ppt__hotel__lobby__153.jpg",
  "imperial-foyer": "ppt__hotel__lobby__ImperialFoyer_s.jpg",
  "imperial-lobby": "ppt__hotel__lobby__004.jpg",
  "imperial-room": "ppt__hotel__rooms__011.jpg",
  "goenka-forecourt": "ppt__hotel__exteriors__369.jpg",
  "goenka-hall": "ppt__hotel__lobby__316.jpg",
  "goenka-entrance": "ppt__hotel__exteriors__303.jpg",
  "peacock-mosaic": "peacockReal2.jpg",
};
const sizes = {};
for (const [name, file] of Object.entries(photos)) {
  const out = `${OUT}/projects/${name}.webp`;
  mk(out);
  const info = await sharp(`${SRC}/${file}`).webp({ quality: 86 }).toFile(out);
  sizes[name] = [info.width, info.height];
}

// Heritage reference (Wikimedia Commons, CC BY 4.0, P. Hughes).
for (const w of [1280, 2400]) {
  const out = `${OUT}/heritage/khas-mahal-${w}.webp`;
  mk(out);
  await sharp(`${SRC}/commons__agra-fort-05.jpg`).resize(w).webp({ quality: 80 }).toFile(out);
}
console.log(JSON.stringify(sizes));
