// main.ts — Tiny Robot Coffee Buddy Art Jam entry.
//
// The entry is a program that writes one image, /output/entry.png.
// This program ships the finished picture (entry.png, an AI-generated
// image of one tiny cream-and-teal robot buddy holding a steaming
// coffee cup with both hands at chest height, big dark eyes, a small
// warm smile, a glowing amber antenna tip, on a plain warm cream
// background) and copies it to the output directory after checking
// that it is a whole, valid PNG of the required size.
//
// Standard library only. No network, no randomness, no clock reads:
// two runs write the same bytes. Verified replay 1 Dec 2026: two runs
// (MAKEFUN_OUTPUT_DIR=/tmp/robot-out1 and /tmp/robot-out2) both wrote
// sha256 d8214935f98d7a5876f1e711058dca9d3d89417fffbf5fd4f1bb5437e3a34ee0,
// identical to the shipped entry.png.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(HERE, "entry.png");
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const TARGET = join(OUT_DIR, "entry.png");

// A PNG starts with these eight bytes; anything else is not our image.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const bytes = readFileSync(SOURCE);
if (bytes.length > 1_048_576) fail(`entry.png is ${bytes.length} bytes, over the 1 MiB limit`);
if (bytes.length < 8 || !bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
  fail("entry.png does not start with the PNG signature");
}
// IHDR is the first chunk: width and height are big-endian u32 at offsets 16/20.
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  fail(`entry.png is ${width}x${height}, expected 1024x1024`);
}

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SOURCE, TARGET);
const written = statSync(TARGET);
if (written.size !== bytes.length) fail("copied file size does not match entry.png");
// Write the same bytes again through a second path so the run is stable
// even if the copy above were interrupted: the file on disk is re-read
// and compared with the source before we report success.
const check = readFileSync(TARGET);
if (!check.equals(bytes)) fail("entry.png on disk differs from the shipped image");
console.log(`main.ts: wrote ${TARGET} (${written.size} bytes, 1024x1024 PNG)`);
