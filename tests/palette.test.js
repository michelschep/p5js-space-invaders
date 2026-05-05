import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

// ── Helpers ───────────────────────────────────────────────

function loadPalette() {
  // vm.runInNewContext doesn't expose `const` declarations on the sandbox;
  // rewrite to `var` so CFG lands on ctx.
  const src = readFileSync(join(root, 'config.js'), 'utf8')
    .replace(/\bconst\b/g, 'var');
  const ctx = {};
  vm.runInNewContext(src, ctx);
  return ctx.CFG.COLORS;
}

function sourceOf(filename) {
  return readFileSync(join(root, filename), 'utf8');
}

const DRAWING_MODULES = ['player.js', 'enemy.js', 'bullet.js', 'sketch.js'];
const REQUIRED_KEYS   = [
  'BG', 'PLAYER', 'BULLET_PLAYER', 'BULLET_ENEMY',
  'ENEMY_TOP', 'ENEMY_MID', 'ENEMY_BOT',
  'ACCENT', 'DIVIDER',
];
const HEX_PATTERN = /#[0-9a-fA-F]{3,6}\b/g;

// ── Tests ─────────────────────────────────────────────────

test('CFG.COLORS is defined', () => {
  const colors = loadPalette();
  assert.ok(colors !== undefined && colors !== null, 'CFG.COLORS should exist');
  assert.equal(typeof colors, 'object');
});

test('CFG.COLORS contains all required keys', () => {
  const colors = loadPalette();
  for (const key of REQUIRED_KEYS) {
    assert.ok(Object.hasOwn(colors, key), `CFG.COLORS is missing key: ${key}`);
  }
});

test('all CFG.COLORS values are valid hex strings', () => {
  const colors = loadPalette();
  const validHex = /^#[0-9a-fA-F]{3}$|^#[0-9a-fA-F]{6}$/;
  for (const [key, value] of Object.entries(colors)) {
    assert.match(
      value,
      validHex,
      `CFG.COLORS.${key} = "${value}" is not a valid hex string`
    );
  }
});

test('drawing modules contain no hardcoded hex strings', () => {
  for (const filename of DRAWING_MODULES) {
    const src = sourceOf(filename);

    // Strip single-line comments so hex values in comments don't trigger
    const noComments = src.replace(/\/\/[^\n]*/g, '');

    const matches = noComments.match(HEX_PATTERN);
    assert.equal(
      matches,
      null,
      `${filename} contains hardcoded hex strings: ${matches}`
    );
  }
});
