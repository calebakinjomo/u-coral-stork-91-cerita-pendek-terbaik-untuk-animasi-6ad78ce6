// Cerita Pendek Terbaik untuk Animasi AI — make.fun bounty entry
// The program writes ONE short story (Bahasa Indonesia) to /output/entry.txt.
// The story is assembled here, in code, from its five scenes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

// Scene 1 — the last passenger at the ojek stand, just before dawn.
const scene1 =
  "Dini hari di pangkalan ojek, Pak Darma menemukan penumpang terakhir: " +
  "seorang kakek berpeci yang meminta diantar pulang, tapi tidak ingat alamatnya. " +
  '"Saya tahu jalannya," kata kakek itu. "Bapak jalan saja."';

// Scene 2 — the ride: the old man navigates by memory alone.
const scene2 =
  "Darma menyalakan motor. Kakek itu menunjuk ke kiri di setiap persimpangan, " +
  "tanpa ragu, seperti membaca peta yang hanya dia lihat. Mereka melewati pasar " +
  "yang baru buka, jembatan kecil, lalu gang sempit yang bahkan Darma tak kenal.";

// Scene 3 — the stop.
const scene3 =
  'Di ujung gang, kakek itu menepuk bahu Darma. "Berhenti."';

// Scene 4 — the house: blue door, mango tree.
const scene4 =
  "Di depan mereka berdiri rumah kecil berpintu biru, di bawah pohon mangga " +
  "yang dahannya menyentuh genteng. Kakek itu turun, berjalan pelan, lalu " +
  "meletakkan telapak tangannya di pintu.";

// Scene 5 — the ending image: the feet remember what the mind forgot.
const scene5 =
  '"Ini rumah saya," bisiknya. "Saya lupa alamatnya. Tapi kaki saya masih ingat."';

const story = [scene1, scene2, scene3, scene4, scene5].join("\n\n");

// Self-check: 1–1000 characters, not whitespace-only (characters, not bytes).
const chars = [...story].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${chars}`);
}
// Byte guard: the tie-break favours the smaller text, so keep the entry
// within 1000 bytes too — a later story edit with multi-byte characters
// could stay under the character cap while blowing the byte budget.
const bytes = Buffer.byteLength(story, "utf8");
if (bytes > 1000) {
  throw new Error(`entry must be at most 1000 bytes, got ${bytes}`);
}
if (story.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}
if (story.endsWith("\n")) {
  throw new Error("entry must not end with a trailing newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", story, "utf8");

// Read back and byte-verify: what is on disk must be exactly what we wrote.
const readBack = readFileSync("/output/entry.txt");
const expected = Buffer.from(story, "utf8");
if (!readBack.equals(expected)) {
  throw new Error("byte verification failed: /output/entry.txt differs from the story");
}
// Check the bytes on disk directly, not just the in-memory string: a
// write-time transformation (e.g. an appended newline) must fail here.
if (readBack.length === 0 || readBack[readBack.length - 1] === 0x0a) {
  throw new Error("byte verification failed: /output/entry.txt is empty or ends with a newline");
}

const sha256 = createHash("sha256").update(readBack).digest("hex");
console.log(`characters: ${chars}`);
console.log(`bytes: ${readBack.length}`);
console.log(`sha256: ${sha256}`);
console.log("entry written and byte-verified: /output/entry.txt");
