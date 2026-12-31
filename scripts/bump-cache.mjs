#!/usr/bin/env node
/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Run this once before you put a new version online (`npm run bump-version`). It writes the same new ?v=... behind every
// script and style sheet, so no browser mixes old files with new ones. It is not a build step: the site also runs
// without ever using it.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), V = new Date().toISOString().replace(/\D/g, '').slice(0, 14); let n = 0;
const files = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? files(path.join(d, e.name)) : e.name.endsWith('.js') ? [path.join(d, e.name)] : []);
const change = (f, re, to) => { const a = fs.readFileSync(f, 'utf8'), b = a.replace(re, to); if (a !== b) { fs.writeFileSync(f, b); n++; } };
for (const f of files(path.join(root, 'js'))) change(f, /((?:from|import)\s+)(['"])(\.{1,2}\/[\w./-]+?\.js)(?:\?v=\d+)?\2/g, (m, a, q, p) => `${a}${q}${p}?v=${V}${q}`);
change(path.join(root, 'index.html'), /((?:src|href)=")((?:js|css)\/[\w.-]+)(?:\?v=\d+)?"/g, (m, a, p) => `${a}${p}?v=${V}"`);
console.log(`version ${V}, ${n} files changed`);
