import test from 'node:test';
import assert from 'node:assert/strict';

import Unidade from '../dominio/Unidade.mjs';
import Cliente from '../dominio/Cliente.mjs';
import Evento from '../dominio/Evento.mjs';
import RegistroSaude from '../dominio/RegistroSaude.mjs';

test('Unidade deve preencher valores padrão quando campos opcionais faltam', () => {
  const unidade = new Unidade({ id: 1, nome: 'Unidade Centro', porte: 'medio' });

  assert.equal(unidade.getId(), 1);
  assert.equal(unidade.getNome(), 'Unidade Centro');
  assert.equal(unidade.getEngagementEvents7d(), 0);
  assert.equal(unidade.getActiveUsers7d(), 0);
  assert.deepEqual(unidade.getEngagementTrend30d(), []);
  assert.deepEqual(unidade.getFunnel90d(), {});
  assert.deepEqual(unidade.getHealthDistribution(), {});
  assert.equal(unidade.getRiscoAbsoluto(), 0);
  assert.deepEqual(unidade.getRiscoDrivers(), []);
});

test('Unidade não deve expor referências mutáveis dos arrays e objetos internos', () => {
  const unidade = new Unidade({
    id: 2,
    nome: 'Unidade Norte',
    engagementTrend30d: [1, 2, 3],
    funnel90d: { leads: 10 },
  });

  unidade.getEngagementTrend30d().push(99);
  unidade.getFunnel90d().leads = 999;

  assert.deepEqual(unidade.getEngagementTrend30d(), [1, 2, 3]);
  assert.deepEqual(unidade.getFunnel90d(), { leads: 10 });
});

test('Cliente deve transformar eventos e histórico de saúde em instâncias das classes de domínio', () => {
  const cliente = new Cliente({
    id: 10,
    nome: 'Cliente A',
    tenantId: 1,
    tenantNome: 'Unidade Centro',
    eventos: [{ data: '2026-12-01', tipo: 'compra', titulo: 'Pedido 1', valor: 150 }],
    healthSeries: [{ data: '2026-12-01', score: 82 }],
  });

  assert.equal(cliente.getTenantId(), 1);
  assert.ok(cliente.getEventos()[0] instanceof Evento);
  assert.equal(cliente.getEventos()[0].getValor(), 150);
  assert.ok(cliente.getHistoricoSaude()[0] instanceof RegistroSaude);
  assert.equal(cliente.getHistoricoSaude()[0].getScore(), 82);
});

test('Cliente sem eventos e sem histórico deve retornar listas vazias', () => {
  const cliente = new Cliente({ id: 11, nome: 'Cliente B', tenantId: 2 });

  assert.deepEqual(cliente.getEventos(), []);
  assert.deepEqual(cliente.getHistoricoSaude(), []);
});

test('Cliente não deve expor a referência mutável da lista de eventos', () => {
  const cliente = new Cliente({
    id: 12,
    nome: 'Cliente C',
    tenantId: 1,
    eventos: [{ data: '2026-12-02', tipo: 'visita', titulo: 'Visita' }],
  });

  cliente.getEventos().pop();

  assert.equal(cliente.getEventos().length, 1);
});

test('Evento sem valor deve retornar null', () => {
  const evento = new Evento({ data: '2026-12-03', tipo: 'contato', titulo: 'Ligação' });

  assert.equal(evento.getValor(), null);
  assert.equal(evento.getTipo(), 'contato');
});
