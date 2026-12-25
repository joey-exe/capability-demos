import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const html = fs.readFileSync(
  path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public/index.html'),
  'utf8'
);
const css = fs.readFileSync(
  path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../shared/b3a/b3a.css'),
  'utf8'
);

test('recovery page exposes the disclaimer, skip link, and a data table', () => {
  assert.match(html, /Statewide resiliency plan/);
  assert.match(html, /href="#main-content"/);
  assert.match(html, /id="main-content"/);
  assert.match(html, /aria-live="polite"/);
  assert.match(html, /<th scope="col">/);
  assert.match(html, /data-theme-set="daylight"/);
  assert.match(html, /data-theme-set="command-dark"/);
  assert.match(html, /mycelium-b3a-theme/);
  assert.match(html, /b3a\/b3a\.css/);
  assert.match(css, /\.criticality-mission-essential/);
  assert.match(html, /id="counts"/);
  assert.match(html, /'criticality-' \+ row.criticality.toLowerCase\(\)/);
  assert.match(html, /document.addEventListener\('DOMContentLoaded'/);
  assert.match(html, /The recovery plan did not load/);
  assert.match(html, /data\/plan\.json/);
  assert.match(html, /data\/audit\.json/);
  assert.match(html, /Capability demo./);
  assert.match(html, /not affiliated with or endorsed by NCDIT or NCEM/);
});
