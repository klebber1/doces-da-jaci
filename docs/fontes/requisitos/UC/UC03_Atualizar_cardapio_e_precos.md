---
rotulo: UC03
---
# Ficha de Caso de Uso

<p class="subtitulo">(descrição textual e diagrama de fluxo)</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Identificação do caso de uso | UC03 – Atualizar cardápio e preços |
| Versão / Situação | 1.1 / Implementado e publicado em docesdajaci.com.br (06/12/2026) |
| Ator principal | Kleber (desenvolvedor) |
| Atores secundários | Confeitaria (informa as mudanças) |
| Requisitos funcionais | RF001, RF006 |
| Regras de negócio | RN01, RN03 |
| Requisitos não funcionais | RNF005, RNF012 |

**Resumo:** Eu altero preço, texto, foto ou a lista de doces no `public/index.html`, rodo os testes e confiro no navegador.

**Gatilho:** A confeitaria informa uma mudança, ou chega a data de um produto sazonal (RN03).

**Pré-condições:** Projeto no meu computador com Node.js 22; mudança confirmada pela confeitaria (RN01).

**Pós-condições:** Mudança pronta e testada no meu computador, aguardando publicação (UC04).

## Fluxo principal

1. Eu abro o projeto no VS Code.
2. Eu edito o bloco do doce no `public/index.html` (e a foto em `public/img/`, com nome novo).
3. Se a quantidade de doces mudou, eu ajusto o número no teste.
4. Eu rodo `npm test` (no PowerShell, `npm.cmd test`).
5. Eu rodo `npm start` e confiro no navegador, no computador e no modo celular.
6. Eu sigo para a publicação (UC04).

## Fluxos alternativos

- A1 – Só preço: passos 1, 2, 4, 5 e 6.
- A2 – Produto sazonal vencido: eu apago o bloco e guardo uma cópia se ele for voltar.

## Fluxos de exceção

- E1 – Teste falhou: eu corrijo e rodo de novo; não sigo para o UC04 com falha.

<div class="quebra"></div>

## Diagrama de fluxo do UC03

![Diagrama de fluxo do UC03](../../../diagramas/png/UC03_fluxo.png)

<p class="legenda">Fonte editável: docs/diagramas/fontes/UC03_fluxo.mmd</p>

## Informações complementares

| Item | Descrição |
|---|---|
| Arquivos | `public/index.html`, `public/img/`, `tests/site.test.js`, `public/sitemap.xml` |
| Frequência de uso | Baixa a média (quando o cardápio muda) |
| Observações | Passo a passo completo em `docs/guia-de-manutencao.md`. |
| Testes | `tests/site.test.js` |

## Histórico

| Evento | Data | Responsável | Observação |
|---|---|---|---|
| Solicitação inicial | 05/12/2026 | Doces da Jaci (Jaciane) | Início do projeto (logo e site) |
| Implementação (Revisão 01) | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão do site |
| Ficha registrada (Revisão 03) | 06/12/2026 | Kleber Franzotti das Neves | Documentação Volere |
| Publicação no ar (versão 1.1 da ficha) | 06/12/2026 | Kleber Franzotti das Neves | Site em docesdajaci.com.br |
| Solicitação de mudança | __/__/____ |  |  |

## Aprovação

| Solicitante (Doces da Jaci – proprietária) | Analista responsável |
|---|---|
| Nome: Jaciane ______________________ | Nome: Kleber Franzotti das Neves |
| Função: proprietária | Função: desenvolvedor responsável |
| Data: ____ / ____ / ______ | Data: ____ / ____ / ______ |
| Assinatura: ______________________ | Assinatura: ______________________ |
