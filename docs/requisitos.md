# Requisitos do Painel de Inteligência Multi-tenant

Documento de requisitos do projeto, preservado do README original do grupo.

## Requisitos Funcionais (RF)
| Código | Requisito | Situação |
| :--- | :--- | :--- |
| RF01 | Exibir unidades com nome e porte. |  Atendido |
| RF02 | Apresentar carteira, engajamento e funil. | Atendido |
| RF03 | Distribuição de saúde da carteira. |  Atendido |
| RF04 | Filtrar uma unidade. |  Atendido |
| RF05 | Comparativo proporcional. |  Atendido |
| RF06 | Ranking / Ordenação. |  Atendido |
| RF07 | Selecionar cliente e ver eventos. | Atendido |
| RF08 | Timeline visual de eventos. |  Atendido |
| RF09 | Métrica em gráfico e tabela. | Atendido |
| RF10 | Tendência histórica. |  Atendido |
| RF11 | Tratar ausência de dados. |  Atendido |
| RF12 | Filtrar/ordenar tabelas. |  Atendido |

## Requisitos Não Funcionais (RNF)
- **Arquitetura:** Separação clara entre componentes visuais, classes de domínio e DAOs.
- **Usabilidade:** Componentes do Ant Design garantem consistência e feedback visual (Spinners e Alertas).
- **Responsividade:** Grid adaptável do Ant Design.
- **Integração:** Tratamento assíncrono seguro com `try/catch` e verificação de `response.ok`.
