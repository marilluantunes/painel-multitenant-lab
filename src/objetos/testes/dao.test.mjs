import test from 'node:test';
import assert from 'node:assert/strict';

import ClienteDAO from '../dao/ClienteDAO.mjs';
import UnidadeDAO from '../dao/UnidadeDAO.mjs';
import Cliente from '../dominio/Cliente.mjs';
import Unidade from '../dominio/Unidade.mjs';

const clientesFake = [
  { id: 1, nome: 'Cliente A', tenantId: 10, tenantNome: 'Unidade Centro', eventos: [], healthSeries: [] },
  { id: 2, nome: 'Cliente B', tenantId: 20, tenantNome: 'Unidade Norte', eventos: [], healthSeries: [] },
  { id: 3, nome: 'Cliente C', tenantId: 10, tenantNome: 'Unidade Centro', eventos: [], healthSeries: [] },
];

const unidadesFake = [
  { id: 10, nome: 'Unidade Centro' },
  { id: 20, nome: 'Unidade Norte' },
];

function mockFetch() {
  globalThis.fetch = async (url) => ({
    ok: true,
    json: async () => (String(url).includes('/clientes') ? clientesFake : unidadesFake),
  });
}

test('ClienteDAO.listar deve retornar instâncias de Cliente', async () => {
  mockFetch();
  const dao = new ClienteDAO();

  const clientes = await dao.listar();

  assert.equal(clientes.length, 3);
  assert.ok(clientes.every((c) => c instanceof Cliente));
});

test('ClienteDAO.listarPorUnidade deve filtrar apenas os clientes da unidade', async () => {
  mockFetch();
  const dao = new ClienteDAO();

  const daUnidade10 = await dao.listarPorUnidade(10);

  assert.equal(daUnidade10.length, 2);
  assert.ok(daUnidade10.every((c) => c.getTenantId() === 10));
});

test('ClienteDAO.buscarPorId deve retornar null quando o cliente não existe', async () => {
  mockFetch();
  const dao = new ClienteDAO();

  assert.equal(await dao.buscarPorId(999), null);
  assert.equal((await dao.buscarPorId(2)).getNome(), 'Cliente B');
});

test('UnidadeDAO.listar deve retornar instâncias de Unidade', async () => {
  mockFetch();
  const dao = new UnidadeDAO();

  const unidades = await dao.listar();

  assert.equal(unidades.length, 2);
  assert.ok(unidades.every((u) => u instanceof Unidade));
});

test('UnidadeDAO.buscarPorId deve retornar null quando a unidade não existe', async () => {
  mockFetch();
  const dao = new UnidadeDAO();

  assert.equal(await dao.buscarPorId(999), null);
});
