---
rotulo: RF006
---
# Ficha de Especificação de Requisitos

<p class="subtitulo">(baseado no Template Volere)</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Identificação do requisito | RF006 – Aviso de prazo em produto sazonal |
| Tipo de requisito | Funcional |
| Versão / Situação | 1.3 / Sem produto sazonal no ar (Revisão 15, 22/12/2026) |
| Caso(s) de uso vinculado(s) | UC01 – Consultar doces; UC03 – Atualizar cardápio e preços |
| Requisitos relacionados | RF001, RN03 |

**Descrição:** Um doce com prazo de encomenda deverá mostrar o aviso no próprio cartão, em destaque. Desde a Revisão 15 (22/12/2026) não há produto sazonal no site: as encomendas de Natal (prazo 20/12/2026) foram retiradas (RN03). A regra volta a valer no próximo produto com prazo.

**Justificativa:** Sem o aviso, clientes pediriam as encomendas de Natal depois do prazo, gerando frustração e mensagens desnecessárias.

**Solicitante:** Doces da Jaci (Jaciane, proprietária).

**Prioridade:** ( X ) Alta   ( ) Média   ( ) Baixa

<small>Alta:  deve ter prioridade sobre as outras. Média: deve ser feita depois das de prioridade maior. Baixa: as últimas a serem feitas.</small>

**Material de apoio:** Prazo informado em 06/12/2026.

## Critérios de aceitação (Fit Criterion)

| # | Critério | Como verificar |
|---|---|---|
| 1 | Todo cartão de produto com prazo mostra a data no título. Hoje não há nenhum. | Abrir o site; inspeção do HTML. |
| 2 | Depois de 20/12/2026 o cartão sai do site ou o aviso muda. | Checklist "Datas a lembrar" em `docs/checklists.md`. |

## Regras de negócio e restrições

- O site é estático: o aviso não some sozinho, eu preciso retirar (RN03).

## Rastreabilidade

| Elemento | Referência |
|---|---|
| Caso de uso | UC01 – Consultar doces; UC03 – Atualizar cardápio e preços |
| Implementação | `src/dados/cardapio.json` (nenhum produto sazonal desde a Revisão 15). As classes `sabores`, `sabor` e `opcoes` saíram do CSS na versão 1.3.0, por falta de uso; um próximo produto sazonal ganha estilo próprio |
| Testes automatizados | `index.html: cada produto tem foto, nome, preço e botão de pedido` |
| Documentos | `docs/checklists.md`, `docs/guia-de-manutencao.md` |

## Histórico

| Evento | Data | Responsável | Observação |
|---|---|---|---|
| Solicitação inicial | 05/12/2026 | Doces da Jaci (Jaciane) | Início do projeto (logo e site) |
| Implementação (Revisão 01) | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão do site |
| Ficha registrada (Revisão 03) | 06/12/2026 | Kleber Franzotti das Neves | Documentação Volere |
| Publicação no ar (versão 1.1 da ficha) | 06/12/2026 | Kleber Franzotti das Neves | Site em docesdajaci.com.br |
| Mudança (versão 1.2 da ficha, Revisão 12) | 15/12/2026 | Kleber Franzotti das Neves | Prazo passou para o título das encomendas de Natal |
| Mudança (versão 1.3 da ficha, Revisão 15) | 22/12/2026 | Kleber Franzotti das Neves | Encomendas de Natal retiradas depois do prazo |
| Revisão 22 (versão 1.3.0 do site) | 28/12/2026 | Kleber Franzotti das Neves | Classes de CSS sem uso retiradas |
| Solicitação de mudança | __/__/____ |  |  |

## Aprovação

| Solicitante (Doces da Jaci – proprietária) | Analista responsável |
|---|---|
| Nome: Jaciane ______________________ | Nome: Kleber Franzotti das Neves |
| Função: proprietária | Função: desenvolvedor responsável |
| Data: ____ / ____ / ______ | Data: ____ / ____ / ______ |
| Assinatura: ______________________ | Assinatura: ______________________ |
