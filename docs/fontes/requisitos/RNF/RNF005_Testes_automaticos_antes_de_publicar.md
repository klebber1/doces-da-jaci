---
rotulo: RNF005
---
# Ficha de Especificação de Requisitos

<p class="subtitulo">(baseado no Template Volere)</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Identificação do requisito | RNF005 – Testes automáticos antes de publicar |
| Tipo de requisito | Não funcional |
| Versão / Situação | 1.3 / Implementado (construção antes dos testes, Revisão 22, 28/12/2026) |
| Caso(s) de uso vinculado(s) | UC03, UC04 |
| Requisitos relacionados | — |

**Descrição:** O projeto deverá ter testes automáticos (`npm test`, hoje 28) e o Render deverá construir o site e rodá-los no build (`buildCommand: node scripts/construir.js && node --test tests/unidade/*.test.js`). Se a construção ou algum teste falhar, nada é publicado. Os testes no navegador (`npm run teste:navegador`, 9) rodam no meu computador.

**Justificativa:** Um erro de digitação (como um número de WhatsApp errado) não chega ao ar.

**Solicitante:** Doces da Jaci (Jaciane, proprietária).

**Prioridade:** ( X ) Alta   ( ) Média   ( ) Baixa

<small>Alta:  deve ter prioridade sobre as outras. Média: deve ser feita depois das de prioridade maior. Baixa: as últimas a serem feitas.</small>

**Material de apoio:** Base de conhecimento de um projeto anterior meu (cabeçalhos, testes, fontes locais).

## Critérios de aceitação (Fit Criterion)

| # | Critério | Como verificar |
|---|---|---|
| 1 | `npm test` termina com `# fail 0`. | Rodar no computador (28 de 28 em 27/12/2026). |
| 2 | O log do Render mostra a construção e os testes rodando. | Log do build no Render (os testes aparecem no log desde 06/12/2026). |

## Regras de negócio e restrições

- Mudanças neste requisito passam pelos testes antes de publicar.

## Rastreabilidade

| Elemento | Referência |
|---|---|
| Caso de uso | UC03, UC04 |
| Implementação | `scripts/construir.js`, `tests/unidade/site.test.js`, `tests/navegador/navegador.js`, `render.yaml` |
| Testes automatizados | todos (28 de componente e 9 no navegador) |
| Documentos | README (seção 3), DOC-57 Plano de Testes |

## Histórico

| Evento | Data | Responsável | Observação |
|---|---|---|---|
| Solicitação inicial | 05/12/2026 | Doces da Jaci (Jaciane) | Início do projeto (logo e site) |
| Implementação (Revisão 01) | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão do site |
| Ficha registrada (Revisão 03) | 06/12/2026 | Kleber Franzotti das Neves | Documentação Volere |
| Publicação no ar (versão 1.1 da ficha) | 06/12/2026 | Kleber Franzotti das Neves | Site em docesdajaci.com.br |
| Plano de testes (versão 1.2 da ficha, Revisão 07) | 07/12/2026 | Kleber Franzotti das Neves | Os testes passaram a constar no DOC-57, com registro de execuções |
| Publicação no ar (versão 1.2 da ficha, Revisão 10) | 14/12/2026 | Kleber Franzotti das Neves | Revisões 06 a 08 publicadas junto com a versão 1.2.1 do site |
| Revisão 22 (versão 1.3.0 do site) | 28/12/2026 | Kleber Franzotti das Neves | Build passa a construir o site antes dos testes; testes no navegador |
| Solicitação de mudança | __/__/____ |  |  |

## Aprovação

| Solicitante (Doces da Jaci – proprietária) | Analista responsável |
|---|---|
| Nome: Jaciane ______________________ | Nome: Kleber Franzotti das Neves |
| Função: proprietária | Função: desenvolvedor responsável |
| Data: ____ / ____ / ______ | Data: ____ / ____ / ______ |
| Assinatura: ______________________ | Assinatura: ______________________ |
