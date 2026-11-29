import test from 'node:test';
import assert from 'node:assert/strict';
import { getPublishedContentCount } from '../app/content-count.js';

test('lê o total exato informado pela API com revalidação em 60 segundos', async () => {
  const count = await getPublishedContentCount(async (url, options) => {
    assert.match(url, /\/api\/v1\/contents\?/);
    assert.deepEqual(options.next, { revalidate: 60 });
    return new Response('[]', { headers: { 'x-pagination-total-rows': '32555' } });
  });
  assert.equal(count, 32555);
});

test('aceita zero conteúdos', async () => {
  const count = await getPublishedContentCount(
    async () => new Response('[]', { headers: { 'x-pagination-total-rows': '0' } }),
  );
  assert.equal(count, 0);
});

test('rejeita respostas inválidas e erros da API', async () => {
  for (const response of [
    new Response('erro', { status: 500 }),
    new Response('[]'),
    new Response('[]', { headers: { 'x-pagination-total-rows': '3.5' } }),
    new Response('[]', { headers: { 'x-pagination-total-rows': '9007199254740992' } }),
  ]) {
    await assert.rejects(getPublishedContentCount(async () => response));
  }
});
