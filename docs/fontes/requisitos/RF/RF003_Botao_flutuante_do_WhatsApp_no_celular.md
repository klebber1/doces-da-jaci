---
rotulo: RF003
---
# Ficha de Especificação de Requisitos

<p class="subtitulo">(baseado no Template Volere)</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Identificação do requisito | RF003 – Botão flutuante do WhatsApp no celular |
| Tipo de requisito | Funcional |
| Versão / Situação | 1.1 / Implementado e publicado em docesdajaci.com.br (06/12/2026) |
| Caso(s) de uso vinculado(s) | UC02 – Pedir pelo WhatsApp |
| Requisitos relacionados | RF002, RNF007 |

**Descrição:** Em telas de até 760 px de largura, o site deverá mostrar um botão redondo do WhatsApp fixo no canto inferior direito, sempre visível durante a rolagem. O rodapé deverá ter espaço extra embaixo (88 px) para o botão não cobrir o texto. No computador, o botão fica escondido.

**Justificativa:** No celular a página é longa e o botão de contato do topo some ao rolar. O botão fixo deixa o pedido a um toque em qualquer ponto da página.

**Solicitante:** Doces da Jaci (Jaciane, proprietária).

**Prioridade:** ( ) Alta   ( X ) Média   ( ) Baixa

<small>Alta:  deve ter prioridade sobre as outras. Média: deve ser feita depois das de prioridade maior. Baixa: as últimas a serem feitas.</small>

**Material de apoio:** Padrão comum em sites de pequenos comércios; ícone do WhatsApp desenhado em SVG dentro da própria página.

## Critérios de aceitação (Fit Criterion)

| # | Critério | Como verificar |
|---|---|---|
| 1 | Em 375 px o botão aparece fixo e não cobre o texto do rodapé. | Conferência no Chromium em 375 px (feita em 06/12/2026). |
| 2 | Em 1366 px o botão não aparece. | Conferência no Chromium. |
| 3 | O botão tem texto para leitores de tela e abre o WhatsApp em nova aba. | Inspeção do HTML; teste `index.html: todos os links de WhatsApp vão para o número certo`. |

## Regras de negócio e restrições

- Tamanho de 60 x 60 px, bom para o dedo.
- Cor laranja forte `#B85A2C` com ícone branco (contraste suficiente).

## Rastreabilidade

| Elemento | Referência |
|---|---|
| Caso de uso | UC02 – Pedir pelo WhatsApp |
| Implementação | `public/index.html` (classe `flutuante`), `public/css/estilo.css` (regra `@media (max-width: 760px)`) |
| Testes automatizados | `index.html: todos os links de WhatsApp vão para o número certo` |
| Documentos | README (seção 8) |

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
