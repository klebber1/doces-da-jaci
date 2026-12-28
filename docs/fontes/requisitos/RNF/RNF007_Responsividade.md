---
rotulo: RNF007
---
# Ficha de Especificação de Requisitos

<p class="subtitulo">(baseado no Template Volere)</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Identificação do requisito | RNF007 – Responsividade e exibição sempre clara |
| Tipo de requisito | Não funcional |
| Versão / Situação | 1.4 / Implementado (celular deitado e telas estreitas, Revisão 22, 28/12/2026) |
| Caso(s) de uso vinculado(s) | UC01, UC02 |
| Requisitos relacionados | — |

**Descrição:** O layout deverá se adaptar a celular, tablet e computador, sem rolagem lateral. Em até 760 px, o destaque vira uma coluna e aparece o botão flutuante. O site deverá aparecer sempre nas cores claras do logo, mesmo quando o navegador estiver com modo escuro automático.

**Justificativa:** A maioria dos clientes deve chegar pelo celular, a partir do link no WhatsApp. Em 15/12/2026, em alguns navegadores de celular, o fundo aparecia marrom escuro por causa do modo escuro automático do navegador; o site não tem versão escura.

**Solicitante:** Doces da Jaci (Jaciane, proprietária).

**Prioridade:** ( X ) Alta   ( ) Média   ( ) Baixa

<small>Alta:  deve ter prioridade sobre as outras. Média: deve ser feita depois das de prioridade maior. Baixa: as últimas a serem feitas.</small>

**Material de apoio:** Base de conhecimento de um projeto anterior meu (cabeçalhos, testes, fontes locais).

## Critérios de aceitação (Fit Criterion)

| # | Critério | Como verificar |
|---|---|---|
| 1 | Sem rolagem lateral em 375, 768 e 1366 px. | Chromium (feito em 06/12/2026); imagens em `docs/previas/`. |
| 2 | Conferido num celular de verdade. | Site publicado em 06/12/2026; falta eu conferir num celular de verdade. |
| 3 | Com o escurecimento automático do navegador ligado, o fundo continua creme. | Teste automático `tema claro: color-scheme "only light"...`; Chromium com escurecimento forçado (feito em 15/12/2026: antes marrom escuro, depois creme). Limite: o modo escuro do Samsung Internet pode ignorar a declaração. |

## Regras de negócio e restrições

- Mudanças neste requisito passam pelos testes antes de publicar.

## Rastreabilidade

| Elemento | Referência |
|---|---|
| Caso de uso | UC01, UC02 |
| Implementação | `src/css/` (inclusive `color-scheme: only light` no `:root`); `<meta name="color-scheme">` em `src/index.html` e `src/404.html` |
| Testes automatizados | CN01 a CN06 (sem rolagem lateral em 6 telas); `css: imagens ... mantêm a proporção (height: auto)`; `tema claro: color-scheme "only light" nas páginas e no :root do CSS` |
| Documentos | README (seção 8) |

## Histórico

| Evento | Data | Responsável | Observação |
|---|---|---|---|
| Solicitação inicial | 05/12/2026 | Doces da Jaci (Jaciane) | Início do projeto (logo e site) |
| Implementação (Revisão 01) | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão do site |
| Ficha registrada (Revisão 03) | 06/12/2026 | Kleber Franzotti das Neves | Documentação Volere |
| Publicação no ar (versão 1.1 da ficha) | 06/12/2026 | Kleber Franzotti das Neves | Site em docesdajaci.com.br |
| Solicitação de mudança (site sempre claro) | 15/12/2026 | Kleber Franzotti das Neves | Fundo marrom escuro em alguns navegadores de celular |
| Implementação (versão 1.2 da ficha, Revisão 11) | 15/12/2026 | Kleber Franzotti das Neves | `color-scheme: only light` nas páginas e no CSS |
| Mudança (versão 1.3 da ficha, Revisão 16) | 22/12/2026 | Kleber Franzotti das Neves | Borda de baixo dos botões da barra de categorias não é mais cortada |
| Revisão 22 (versão 1.3.0 do site) | 28/12/2026 | Kleber Franzotti das Neves | Celular deitado (logo baixo, destaque em duas colunas), botão redondo menor em telas estreitas, topo alinhado no monitor grande, barra de categorias opaca |
| Solicitação de mudança | __/__/____ |  |  |

## Aprovação

| Solicitante (Doces da Jaci – proprietária) | Analista responsável |
|---|---|
| Nome: Jaciane ______________________ | Nome: Kleber Franzotti das Neves |
| Função: proprietária | Função: desenvolvedor responsável |
| Data: ____ / ____ / ______ | Data: ____ / ____ / ______ |
| Assinatura: ______________________ | Assinatura: ______________________ |
