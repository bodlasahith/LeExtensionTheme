#!/usr/bin/env node
// Checks every theme in package.json: the file is strict JSON, and in light
// themes every syntax color is readable on the editor background
// (WCAG contrast >= 4.5:1). Dark-theme problems are printed as warnings.
// No dependencies: `npm run check`.
const fs = require('fs');
const path = require('path');

const MIN_CONTRAST = 4.5;
const root = path.join(__dirname, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

function parseHex(hex) {
  let h = hex.replace('#', '');
  if (h.length === 3 || h.length === 4) h = h.split('').map((c) => c + c).join('');
  const c = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  const a = h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
  return { c, a };
}

function onBackground(fg, bg) {
  const f = parseHex(fg);
  const b = parseHex(bg).c;
  return f.c.map((v, i) => Math.round(v * f.a + b[i] * (1 - f.a)));
}

function luminance(rgb) {
  const [r, g, b] = rgb.map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

let failures = 0;
for (const theme of pkg.contributes.themes) {
  const file = path.join(root, theme.path);
  let data;
  try {
    data = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (err) {
    console.error(`FAIL ${theme.label}: not valid JSON (${err.message})`);
    failures++;
    continue;
  }
  const bg = data.colors['editor.background'];
  const light = theme.uiTheme === 'vs';
  const low = [];
  for (const rule of data.tokenColors || []) {
    const fg = rule.settings && rule.settings.foreground;
    if (!fg) continue;
    const ratio = contrast(onBackground(fg, bg), parseHex(bg).c);
    if (ratio < MIN_CONTRAST) low.push(`${rule.name} ${fg} ${ratio.toFixed(2)}:1`);
  }
  const count = (data.tokenColors || []).length;
  if (low.length === 0) {
    console.log(`ok   ${theme.label}: ${count} token rules, all >= ${MIN_CONTRAST}:1`);
  } else if (light) {
    console.error(`FAIL ${theme.label}: ${low.length} of ${count} token colors below ${MIN_CONTRAST}:1 on ${bg}`);
    low.forEach((l) => console.error(`       ${l}`));
    failures++;
  } else {
    console.warn(`warn ${theme.label}: ${low.length} of ${count} token colors below ${MIN_CONTRAST}:1 on ${bg}`);
    low.forEach((l) => console.warn(`       ${l}`));
  }
}
process.exit(failures ? 1 : 0);
