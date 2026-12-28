---
rotulo: UC03
---
# Ficha de Caso de Uso

<p class="subtitulo">(descrição textual e diagrama de fluxo)</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Identificação do caso de uso | UC03 – Atualizar cardápio e preços |
| Versão / Situação | 1.2 / Implementado (cardápio em JSON, Revisão 22, 28/12/2026) |
| Ator principal | Kleber (desenvolvedor) |
| Atores secundários | Confeitaria (informa as mudanças) |
| Requisitos funcionais | RF001, RF006 |
| Regras de negócio | RN01, RN03 |
| Requisitos não funcionais | RNF005, RNF012 |

**Resumo:** Eu altero preço, texto, foto ou a lista de doces em `src/dados/cardapio.json`, rodo os testes e confiro no navegador.

**Gatilho:** A confeitaria informa uma mudança, ou chega a data de um produto sazonal (RN03).

**Pré-condições:** Projeto no meu computador com Node.js 22; mudança confirmada pela confeitaria (RN01).

**Pós-condições:** Mudança pronta e testada no meu computador, aguardando publicação (UC04).

## Fluxo principal

1. Eu abro o projeto no VS Code.
2. Eu edito o doce em `src/dados/cardapio.json` (e a foto em `src/img/produtos/`, com nome novo). A barra de categorias e os contadores se atualizam sozinhos.
3. Se a quantidade de doces mudou, eu ajusto o total no teste.
4. Eu rodo `npm test` (no PowerShell, `npm.cmd test`).
5. Eu rodo `npm start` e confiro no navegador, no computador e no modo celular.
6. Eu sigo para a publicação (UC04).

## Fluxos alternativos

- A1 – Só preço: passos 1, 2, 4, 5 e 6.
- A2 – Produto sazonal vencido: eu apago o bloco do produto no `cardapio.json` e guardo uma cópia se ele for voltar.

## Fluxos de exceção

- E1 – Teste falhou, ou a construção parou por erro no `cardapio.json`: eu corrijo e rodo de novo; não sigo para o UC04 com falha.

<div class="quebra"></div>

## Diagrama de fluxo do UC03

![Diagrama de fluxo do UC03](../../../diagramas/png/UC03_fluxo.png)

<p class="legenda">Fonte editável: docs/diagramas/fontes/UC03_fluxo.mmd</p>

## Informações complementares

| Item | Descrição |
|---|---|
| Arquivos | `src/dados/cardapio.json`, `src/img/produtos/`, `tests/unidade/site.test.js` (a data do sitemap é automática) |
| Frequência de uso | Baixa a média (quando o cardápio muda) |
| Observações | Passo a passo completo em `docs/guia-de-manutencao.md`. |
| Testes | `tests/unidade/site.test.js`; se mexer no layout, `tests/navegador/navegador.js` |

## Histórico

| Evento | Data | Responsável | Observação |
|---|---|---|---|
| Solicitação inicial | 05/12/2026 | Doces da Jaci (Jaciane) | Início do projeto (logo e site) |
| Implementação (Revisão 01) | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão do site |
| Ficha registrada (Revisão 03) | 06/12/2026 | Kleber Franzotti das Neves | Documentação Volere |
| Publicação no ar (versão 1.1 da ficha) | 06/12/2026 | Kleber Franzotti das Neves | Site em docesdajaci.com.br |
| Revisão 22 (versão 1.3.0 do site) | 28/12/2026 | Kleber Franzotti das Neves | Cardápio editado em src/dados/cardapio.json |
| Solicitação de mudança | __/__/____ |  |  |

## Aprovação

| Solicitante (Doces da Jaci – proprietária) | Analista responsável |
|---|---|
| Nome: Jaciane ______________________ | Nome: Kleber Franzotti das Neves |
| Função: proprietária | Função: desenvolvedor responsável |
| Data: ____ / ____ / ______ | Data: ____ / ____ / ______ |
| Assinatura: ______________________ | Assinatura: ______________________ |
