// Tests for tools/build-facts.mjs. Run: node --test tools/build-facts.test.mjs
// Node standard library only. Every case uses a temporary copy of the source; the committed files must never change.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync, existsSync, mkdirSync, copyFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const GEN = join(ROOT, 'tools', 'build-facts.mjs');
const SOURCE = JSON.parse(readFileSync(join(ROOT, 'tools', 'facts-source.json'), 'utf8'));
const COMMITTED = ['FACTS.md', 'facts.json', join('profile', 'README.md')];
const TMP = mkdtempSync(join(tmpdir(), 'build-facts-'));

const run = (...args) => spawnSync(process.execPath, [GEN, ...args], { encoding: 'utf8' });
const snapshot = () => COMMITTED.map((f) => readFileSync(join(ROOT, f), 'utf8'));
let n = 0;
const sourceWith = (mutate) => {
  const s = structuredClone(SOURCE);
  mutate(s);
  const p = join(TMP, `source-${++n}.json`);
  writeFileSync(p, JSON.stringify(s));
  return p;
};

test('committed files match the source (--check exits 0)', () => {
  const r = run('--check');
  assert.equal(r.status, 0, r.stderr);
});

test('missing top-level field: exit 2, message names the field', () => {
  const r = run('--check', '--source', sourceWith((s) => { delete s.audiences; }));
  assert.equal(r.status, 2);
  assert.match(r.stderr, /missing or empty field "audiences"/);
});

test('missing nested field: exit 2, message names the path', () => {
  const r = run('--check', '--source', sourceWith((s) => { delete s.company.location; }));
  assert.equal(r.status, 2);
  assert.match(r.stderr, /company\.location/);
});

test('product without url: exit 2', () => {
  const r = run('--check', '--source', sourceWith((s) => { delete s.products[1].url; }));
  assert.equal(r.status, 2);
  assert.match(r.stderr, /products\[1\] is missing "url"/);
});

test('source file does not exist: exit 2', () => {
  const r = run('--check', '--source', join(TMP, 'does-not-exist.json'));
  assert.equal(r.status, 2);
  assert.match(r.stderr, /source file not found/);
});

test('drift: --check exits 1 and writes nothing', () => {
  const before = snapshot();
  const r = run('--check', '--source', sourceWith((s) => { s.last_verified = '2000-01-01'; }));
  assert.equal(r.status, 1);
  assert.match(r.stderr, /out of date: FACTS\.md/);
  assert.deepEqual(snapshot(), before);
});

test('--source without --check or --out: refused with exit 2, committed files unchanged', () => {
  const before = snapshot();
  const r = run('--source', sourceWith((s) => { s.last_verified = '2000-01-01'; }));
  assert.equal(r.status, 2);
  assert.match(r.stderr, /needs --out/);
  assert.deepEqual(snapshot(), before);
});

test('--source with --out writes only into the out directory', () => {
  const before = snapshot();
  const out = join(TMP, 'out');
  const r = run('--source', sourceWith((s) => { s.last_verified = '2000-01-01'; }), '--out', out);
  assert.equal(r.status, 0, r.stderr);
  for (const f of COMMITTED) assert.ok(existsSync(join(out, f)), `missing ${f} in out dir`);
  assert.match(readFileSync(join(out, 'FACTS.md'), 'utf8'), /Last verified: 2000-01-01/);
  assert.deepEqual(snapshot(), before);
});

test('--out together with --check: refused with exit 2', () => {
  const r = run('--check', '--out', join(TMP, 'x'));
  assert.equal(r.status, 2);
});

test('CRLF working copies (Windows checkout) do not count as drift', () => {
  // a temp repo layout: generator + source + committed files converted to CRLF, then --check there
  const repo = join(TMP, 'crlf');
  mkdirSync(join(repo, 'tools'), { recursive: true });
  mkdirSync(join(repo, 'profile'), { recursive: true });
  copyFileSync(GEN, join(repo, 'tools', 'build-facts.mjs'));
  copyFileSync(join(ROOT, 'tools', 'facts-source.json'), join(repo, 'tools', 'facts-source.json'));
  for (const f of COMMITTED) writeFileSync(join(repo, f), readFileSync(join(ROOT, f), 'utf8').replace(/\r?\n/g, '\r\n'));
  const r = spawnSync(process.execPath, [join(repo, 'tools', 'build-facts.mjs'), '--check'], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
});
