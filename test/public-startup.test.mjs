import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';

test('o painel interno começa oculto mesmo sem CSS ou JavaScript', () => {
  const html = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');
  assert.match(html, /<aside\b[^>]*id="sidebar"[^>]*\bhidden\b/);
  assert.match(html, /<header\b[^>]*class="topbar"[^>]*\bhidden\b/);
});

test('o JavaScript público não contém os registros históricos da planilha', () => {
  const client = readFileSync(new URL('../public/app.js', import.meta.url), 'utf8');
  assert.doesNotMatch(client, /OS-20260912-01|v-20260910-01|fix-aluguel|prd-carregador-iphone/);
});
