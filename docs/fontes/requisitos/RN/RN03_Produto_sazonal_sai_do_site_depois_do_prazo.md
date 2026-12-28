---
rotulo: RN03
---
# Ficha de Especificação de Requisitos

<p class="subtitulo">(baseado no Template Volere)</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Identificação do requisito | RN03 – Produto sazonal sai do site depois do prazo |
| Tipo de requisito | Regra de negócio |
| Versão / Situação | 1.3 / Aplicada (encomendas de Natal retiradas, Revisão 15, 22/12/2026) |
| Caso(s) de uso vinculado(s) | UC03 |
| Requisitos relacionados | RF006 |

**Descrição:** Um doce com prazo de encomenda deverá ser retirado do site, ou ter o aviso trocado, no dia seguinte ao fim do prazo. Último caso: encomendas de Natal até 20/12/2026, retiradas na Revisão 15 (22/12/2026).

**Justificativa:** O site não tem como esconder o doce sozinho (não tem JavaScript nem servidor). A retirada depende de mim.

**Solicitante:** Doces da Jaci (Jaciane, proprietária).

**Prioridade:** ( X ) Alta   ( ) Média   ( ) Baixa

<small>Alta:  deve ter prioridade sobre as outras. Média: deve ser feita depois das de prioridade maior. Baixa: as últimas a serem feitas.</small>

**Material de apoio:** `docs/checklists.md`, "Datas a lembrar".

## Critérios de aceitação (Fit Criterion)

| # | Critério | Como verificar |
|---|---|---|
| 1 | Em 21/12/2026 o cartão das encomendas de Natal não oferece mais encomenda. | Abrir o site nessa data. |

## Regras de negócio e restrições

- Ao retirar, eu ajusto o número de produtos no teste e guardo o bloco se o doce for voltar.

## Rastreabilidade

| Elemento | Referência |
|---|---|
| Caso de uso | UC03 |
| Implementação | `src/index.html`, `tests/unidade/site.test.js` |
| Testes automatizados | `index.html: cada produto tem foto, nome, preço e botão de pedido` |
| Documentos | `docs/guia-de-manutencao.md` |

## Histórico

| Evento | Data | Responsável | Observação |
|---|---|---|---|
| Solicitação inicial | 05/12/2026 | Doces da Jaci (Jaciane) | Início do projeto (logo e site) |
| Implementação (Revisão 01) | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão do site |
| Ficha registrada (Revisão 03) | 06/12/2026 | Kleber Franzotti das Neves | Documentação Volere |
| Publicação no ar (versão 1.1 da ficha) | 06/12/2026 | Kleber Franzotti das Neves | Site em docesdajaci.com.br |
| Mudança (versão 1.2 da ficha, Revisão 12) | 15/12/2026 | Kleber Franzotti das Neves | Regra passa a valer para as encomendas de Natal |
| Mudança (versão 1.3 da ficha, Revisão 15) | 22/12/2026 | Kleber Franzotti das Neves | Encomendas de Natal retiradas do site |
| Solicitação de mudança | __/__/____ |  |  |

## Aprovação

| Solicitante (Doces da Jaci – proprietária) | Analista responsável |
|---|---|
| Nome: Jaciane ______________________ | Nome: Kleber Franzotti das Neves |
| Função: proprietária | Função: desenvolvedor responsável |
| Data: ____ / ____ / ______ | Data: ____ / ____ / ______ |
| Assinatura: ______________________ | Assinatura: ______________________ |
