---
rotulo: RF004
---
# Ficha de Especificação de Requisitos

<p class="subtitulo">(baseado no Template Volere)</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Identificação do requisito | RF004 – Página própria para endereço inexistente (404) |
| Tipo de requisito | Funcional |
| Versão / Situação | 1.1 / Implementado e publicado em docesdajaci.com.br (06/12/2026) |
| Caso(s) de uso vinculado(s) | UC01 – Consultar doces |
| Requisitos relacionados | RNF002 |

**Descrição:** Quando alguém abrir um endereço que não existe no site, deverá aparecer a página "Esta página não existe", com o selo do logo, uma explicação curta e o botão "Ver os doces", que leva à página inicial. A página não deverá ser indexada pelo Google (`noindex`).

**Justificativa:** Um link digitado errado não pode deixar o cliente numa tela genérica de erro: ele deve voltar aos doces em um clique.

**Solicitante:** Doces da Jaci (Jaciane, proprietária).

**Prioridade:** ( ) Alta   ( X ) Média   ( ) Baixa

<small>Alta:  deve ter prioridade sobre as outras. Média: deve ser feita depois das de prioridade maior. Baixa: as últimas a serem feitas.</small>

**Material de apoio:** Arquivo `public/404.html`.

## Critérios de aceitação (Fit Criterion)

| # | Critério | Como verificar |
|---|---|---|
| 1 | No servidor local, um endereço inexistente responde 404 com a página própria. | `npm start` e abrir `/teste` (feito em 06/12/2026). |
| 2 | A página usa caminhos começando com `/`, para funcionar em qualquer endereço. | Inspeção do HTML; teste `404.html: todo arquivo citado existe`. |
| 3 | No Render, a página 404 própria aparece. | A conferir no primeiro deploy: eu não confirmei na documentação do Render que ele usa o `404.html` sozinho. |

## Regras de negócio e restrições

- Sem JavaScript e sem estilo dentro do HTML (CSP).

## Rastreabilidade

| Elemento | Referência |
|---|---|
| Caso de uso | UC01 – Consultar doces |
| Implementação | `public/404.html`, `scripts/servidor.js` (servidor local) |
| Testes automatizados | `404.html: ...` (5 testes) |
| Documentos | `docs/checklists.md` (primeira publicação) |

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
