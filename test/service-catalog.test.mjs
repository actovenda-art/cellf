import test from 'node:test';
import assert from 'node:assert/strict';
import { resetLegacyServiceCatalog, SERVICE_CATALOG_VERSION } from '../api/service-catalog.mjs';

test('a limpeza do catálogo preserva os nomes e valores das ordens históricas', () => {
  const previous = {
    settings: { companyName: 'CELLF' },
    services: [{ id: 'old-screen', name: 'Troca de tela OLED', price: 350 }],
    orders: [{ id: 'OS-1', device: 'iPhone 11', serviceId: 'old-screen', value: 350, serviceCost: 120 }]
  };
  const next = resetLegacyServiceCatalog(previous);
  assert.deepEqual(next.services, []);
  assert.deepEqual(next.deviceModels, ['iPhone 11']);
  assert.equal(next.orders[0].serviceName, 'Troca de tela OLED');
  assert.equal(next.orders[0].value, 350);
  assert.equal(next.orders[0].serviceCost, 120);
  assert.equal(next.settings.companyName, 'CELLF');
  assert.equal(next.serviceCatalogVersion, SERVICE_CATALOG_VERSION);
  assert.equal(previous.services.length, 1);
  assert.equal(resetLegacyServiceCatalog(next), next);
});

test('fichas sem serviço antigo usam o defeito registrado na ordem', () => {
  const next = resetLegacyServiceCatalog({ services: [], orders: [{ id: 'OS-2', device: 'Galaxy A55', issue: 'Reparo de conector' }] });
  assert.equal(next.orders[0].serviceName, 'Reparo de conector');
});
