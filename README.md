# Painel de Inteligência Multi-tenant - Distribuidora Vetor

[![CI](https://github.com/marilluantunes/painel-multitenant-lab/actions/workflows/ci.yml/badge.svg)](https://github.com/marilluantunes/painel-multitenant-lab/actions/workflows/ci.yml)

> **Sobre este repositório:** este é o repositório de continuação pessoal do projeto [painel-multitenant](https://github.com/marilluantunes/painel-multitenant), desenvolvido em grupo no programa Bolsa Futuro Digital, em parceria com a Primora. Todo o histórico de commits da equipe foi preservado aqui, com os créditos de cada integrante. As melhorias desta continuação estão descritas no final deste README.

Painel web que compara o desempenho das unidades de uma distribuidora fictícia, mostrando saúde da carteira, funil de vendas e faturamento.

**No ar:** https://painel-multitenant-lab.vercel.app

## Como rodar

```bash
git clone https://github.com/marilluantunes/painel-multitenant-lab.git
cd painel-multitenant-lab
npm install
npm run dev
npm test
```

## Repositório original

Projeto Integrador do programa **Bolsa Futuro Digital**, em parceria com a **Primora**, feito em grupo: [painel-multitenant](https://github.com/marilluantunes/painel-multitenant).

Equipe: Maria Luiza (front-end, domínio e telas), alunotgn (API n8n), Hirahoshi (DAOs) e Augusto6399. Os créditos estão no histórico de commits.

## Telas

![Visão Geral](docs/imagens/desktop/visao-geral.png)

![Card detalhado](docs/imagens/desktop/card-modelo.png)

![Comparativo](docs/imagens/desktop/comparativo.png)

![Comparativo - gráfico e tabela](docs/imagens/desktop/comparativo-grafico-tabela.png)

![Histórico](docs/imagens/desktop/historico.png)

**Tela de erro da API** — card com botão de tentar novamente e detalhes técnicos:

![Tela de erro da API](docs/imagens/erro-api.png)

**Console** — o front-end consumindo a API:

![Console consumindo a API](docs/imagens/console-api.png)

## Tecnologias e backend

Front-end em React 19 com Vite, Ant Design, Recharts e React Router. O backend é um workflow no n8n que expõe a API REST consumida pelo painel (endpoints `/unidades` e `/clientes`); a URL base é configurável pela variável `VITE_API_BASE_URL`.

## Minhas melhorias nesta continuação

- **Reload em rotas internas:** corrigi o 404 ao atualizar a página em rotas como `/visao-geral` na Vercel.
- **Testes automatizados:** suíte com o testador nativo do Node (`npm test`) para domínio e DAOs.
- **CI no GitHub:** testes e build rodam a cada push.
- **Tela de erro da API:** card com mensagem amigável, botão "Tentar novamente" e detalhes técnicos recolhíveis.
