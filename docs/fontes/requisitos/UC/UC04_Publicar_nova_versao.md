---
rotulo: UC04
---
# Ficha de Caso de Uso

<p class="subtitulo">(descrição textual e diagrama de fluxo)</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Identificação do caso de uso | UC04 – Publicar nova versão |
| Versão / Situação | 1.2 / Em uso (construção no build, Revisão 22, 28/12/2026) |
| Ator principal | Kleber (desenvolvedor) |
| Atores secundários | Render (hospedagem); GitHub (repositório) |
| Requisitos funcionais | RF001 a RF006 |
| Regras de negócio | — |
| Requisitos não funcionais | RNF005, RNF010, RNF011 |

**Resumo:** Eu faço commit e push na branch `main`; o Render constrói o site, roda os testes e, se passarem, publica a pasta `dist/`.

**Gatilho:** Mudança conferida no UC03.

**Pré-condições:** Repositório ligado ao Render pelo Blueprint (`render.yaml`).

**Pós-condições:** Nova versão no ar em docesdajaci.com.br; se os testes falharem, a versão anterior continua no ar.

## Fluxo principal

1. Eu atualizo o histórico de versões do README.
2. Eu faço o commit e o push na `main` pelo VS Code.
3. O Render inicia o deploy (`autoDeploy: true`).
4. O Render roda `node scripts/construir.js` e os testes de `tests/unidade/`.
5. Com a construção e os testes passando, o Render publica `dist/` na CDN.
6. Eu confiro a aba Events do Render e abro o site.

## Fluxos alternativos

- A1 – Primeira publicação: Render, New, Blueprint, escolher o repositório (README, seção 4).

## Fluxos de exceção

- E1 – Testes falharam no Render: o deploy é cancelado, a versão anterior continua no ar, e eu corrijo e publico de novo.
- E2 – Render fora do ar: veja o DOC-47 (continuidade), que fica com a documentação privada, fora do repositório.

<div class="quebra"></div>

## Diagrama de fluxo do UC04

![Diagrama de fluxo do UC04](../../../diagramas/png/UC04_fluxo.png)

<p class="legenda">Fonte editável: docs/diagramas/fontes/UC04_fluxo.mmd</p>

## Informações complementares

| Item | Descrição |
|---|---|
| Telas | Painel do Render (Events), VS Code |
| Frequência de uso | A cada mudança |
| Observações | Commit, push e publicação são feitos só por mim. |
| Testes | Os 28 testes rodam no build do Render |

## Histórico

| Evento | Data | Responsável | Observação |
|---|---|---|---|
| Solicitação inicial | 05/12/2026 | Doces da Jaci (Jaciane) | Início do projeto (logo e site) |
| Implementação (Revisão 01) | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão do site |
| Ficha registrada (Revisão 03) | 06/12/2026 | Kleber Franzotti das Neves | Documentação Volere |
| Publicação no ar (versão 1.1 da ficha) | 06/12/2026 | Kleber Franzotti das Neves | Site em docesdajaci.com.br |
| Revisão 22 (versão 1.3.0 do site) | 28/12/2026 | Kleber Franzotti das Neves | Build constrói o site e publica dist/ |
| Solicitação de mudança | __/__/____ |  |  |

## Aprovação

| Solicitante (Doces da Jaci – proprietária) | Analista responsável |
|---|---|
| Nome: Jaciane ______________________ | Nome: Kleber Franzotti das Neves |
| Função: proprietária | Função: desenvolvedor responsável |
| Data: ____ / ____ / ______ | Data: ____ / ____ / ______ |
| Assinatura: ______________________ | Assinatura: ______________________ |
