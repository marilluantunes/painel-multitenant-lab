# Painel de Inteligência Multi-tenant - Distribuidora Vetor

[![CI](https://github.com/marilluantunes/painel-multitenant-lab/actions/workflows/ci.yml/badge.svg)](https://github.com/marilluantunes/painel-multitenant-lab/actions/workflows/ci.yml)
[![Deploy](https://img.shields.io/badge/deploy-Vercel-black?logo=vercel)](https://painel-multitenant-lab.vercel.app)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)

**Autora da continuação:** Maria Luiza Antunes ([@marilluantunes](https://github.com/marilluantunes))

> **Sobre este repositório:** Este projeto nasceu no repositório [painel-multitenant](https://github.com/marilluantunes/painel-multitenant), desenvolvido em grupo no programa Bolsa Futuro Digital, em parceria com a Primora. Este repositório é a minha continuação pessoal dele: o histórico completo de commits da equipe foi preservado aqui, com os créditos de cada integrante, e as melhorias que fiz depois estão descritas no final deste README.

Painel web criado no Projeto Integrador do programa **Bolsa Futuro Digital (BFD)**, em parceria com a **Primora**, para a fictícia **Distribuidora Vetor**: ele compara o desempenho das unidades regionais da empresa (saúde da carteira, funil de vendas e faturamento) a partir de uma API REST, com indicadores visuais fáceis de ler.

**Aplicação em produção:** [painel-multitenant-lab.vercel.app](https://painel-multitenant-lab.vercel.app)


## Telas

**Visão Geral:**

![Visão Geral](docs/imagens/desktop/visao-geral.png)

![Card detalhado](docs/imagens/desktop/card-modelo.png)

**Comparativo:**

![Comparativo](docs/imagens/desktop/comparativo.png)

![Comparativo: gráfico e tabela](docs/imagens/desktop/comparativo-grafico-tabela.png)

**Histórico de Clientes:**

![Histórico](docs/imagens/desktop/historico.png)

**Tela de erro da API:** quando a API não responde, o painel mostra um card com botão de tentar novamente e detalhes técnicos:

![Tela de erro da API](docs/imagens/erro-api.png)

**Console:** o front-end consumindo a API, com as requisições retornando status 200:

![Console consumindo a API](docs/imagens/console-api.png)

## Visão Geral

O painel consolida os indicadores das unidades da Distribuidora Vetor em uma interface única: saúde da carteira, funil de vendas, receita e riscos. A navegação é organizada em três telas: Visão Geral (cards por unidade, com filtros), Comparativo (tabela e gráficos lado a lado) e Histórico (linha do tempo de eventos por cliente).

A aplicação segue uma arquitetura em camadas: as telas consomem os dados por meio de DAOs (Data Access Objects), que centralizam o acesso à API REST e isolam a interface das regras de comunicação. Quando a API falha, o erro é tratado de forma padronizada e exibido em um card com opção de nova tentativa e detalhes técnicos.

Minha contribuição: desenvolvi a visão geral com filtros, a tabela comparativa, o card detalhado das unidades, a timeline de eventos e a navegação com React Router.

### Fluxo de dados

O fluxo começa quando uma tela carrega: ela pede os dados ao DAO, que faz a requisição à API, organiza a resposta nas classes de domínio e devolve para a tela renderizar. Se a requisição falhar, o DAO sinaliza o erro e a tela exibe o card de erro.

```mermaid
flowchart LR
    TELAS["Telas React<br/>Visão Geral / Comparativo / Histórico"] -->|"1. tela carrega e pede os dados"| DAO["DAOs<br/>UnidadeDAO / ClienteDAO"]
    DAO -->|"2. requisição GET"| API["API REST (n8n)<br/>GET /unidades<br/>GET /clientes"]
    API -->|"3. resposta JSON"| DAO
    DAO -->|"4. dados organizados"| DOM["Classes de domínio<br/>Unidade / Cliente / Evento"]
    DOM -->|"5. tela renderiza"| TELAS
    DAO -. "se a requisição falhar" .-> ERRO["Card de erro<br/>tentar novamente + detalhes"]
```

## Tecnologias

| Camada | Tecnologia |
| --- | --- |
| Interface | React 19, Vite, JavaScript |
| Componentes e gráficos | Ant Design, Recharts |
| Navegação | React Router |
| Backend | API REST em workflow n8n (`GET /unidades`, `GET /clientes`) |
| Testes | Testador nativo do Node (`node:test`) |
| CI | GitHub Actions (testes e build a cada push) |
| Deploy | Vercel |

A comunicação com a API fica em `src/config/api.js`, usando `fetch`. Se uma requisição falhar, o erro é enriquecido com endpoint, status e horário, e a tela exibe o card de erro.

## Documentação

- [Requisitos funcionais e não funcionais](docs/requisitos.md): documento completo de requisitos do projeto, preservado do README original do grupo.

## Backend

O backend do projeto é um workflow do n8n que expõe uma API REST consumida pelo painel. A URL base é configurável pela variável `VITE_API_BASE_URL`:

| Endpoint | Método | Descrição |
| --- | --- | --- |
| `/unidades` | GET | Lista as unidades com métricas de carteira, receita, funil e riscos |
| `/clientes` | GET | Lista os clientes com eventos e série de saúde |

No front-end, a comunicação fica centralizada em `src/config/api.js` (via `fetch`) e os DAOs consomem esses endpoints, convertendo as respostas JSON nas classes de domínio. Falhas de requisição são tratadas de forma padronizada: o erro carrega endpoint, status e horário, e a interface exibe o card de erro com opção de nova tentativa.

## Como rodar

### Pré-requisitos

- Node.js 20 ou superior
- npm

### Instalação e execução

```bash
# 1. Clone o repositório
git clone https://github.com/marilluantunes/painel-multitenant-lab.git
cd painel-multitenant-lab

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação abre em `http://localhost:5173` e já consome a API pública do projeto. Para apontar para outra API, crie um arquivo `.env.local` na raiz:

```env
VITE_API_BASE_URL=https://n8n.incluc0de.com.br/webhook/primora/v1
```

### Testes

```bash
npm test
```

A suíte usa o testador nativo do Node e cobre as validações das classes de domínio, o comportamento dos DAOs (listagem, filtro por unidade e buscas) e a camada de API. O mesmo comando roda no GitHub Actions a cada push, junto com o build de produção.

### Build de produção

```bash
npm run build
npm run preview
```

## Minhas melhorias nesta continuação

- **Reload corrigido na Vercel:** rotas internas como `/visao-geral` agora carregam direto, sem erro 404.
- **Testes automatizados:** suíte com o testador nativo do Node (`npm test`), cobrindo as validações dos dados e o consumo da API.
- **CI no GitHub Actions:** testes e build rodam a cada push.
- **Tela de erro da API:** card com botão de tentar novamente e detalhes técnicos recolhíveis (endpoint, status, mensagem e horário), substituindo o aviso vermelho antigo.
