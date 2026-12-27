#!/usr/bin/env node
// Builds every character.svg / scene.svg of "The Curious Minds" from art-src/, plus the collection key art.
// Dependency-free (Node 18+). Output is deterministic, so a rebuild without source changes is a no-op diff.
//
//   node scripts/build-art.mjs            write all tutors' art and the key art
//   node scripts/build-art.mjs einstein   only tutors whose slug contains "einstein" (key art is skipped)
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { COLLECTION } from "../art-src/collection.mjs";
import keyArt from "../art-src/keyart.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const only = process.argv[2];

function write(rel, text) {
  const path = join(root, rel);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text);
  console.log(`${rel}  ${(Buffer.byteLength(text) / 1024).toFixed(1)} KB`);
}

const built = new Map();
for (const t of COLLECTION) {
  if (only && !t.slug.includes(only)) continue;
  const character = t.character();
  const scene = t.scene();
  built.set(t.slug, { character, scene });
  write(`tutors/${t.slug}/character.svg`, character);
  write(`tutors/${t.slug}/scene.svg`, scene);
}

if (!only) {
  const svg = keyArt({
    scene: COLLECTION[0].scene({ props: false }),
    cast: COLLECTION.map((t) => built.get(t.slug).character),
  });
  write("collection/key-art.svg", svg);
  write(".github/social-preview.svg", svg);
}
