---
rotulo: RNF011
---
# Ficha de Especificação de Requisitos

<p class="subtitulo">(baseado no Template Volere)</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Identificação do requisito | RNF011 – Fonte única dos cabeçalhos |
| Tipo de requisito | Não funcional |
| Versão / Situação | 1.2 / Implementado e publicado em docesdajaci.com.br (06/12/2026); conferido no ar em 07/12/2026 |
| Caso(s) de uso vinculado(s) | UC03, UC04 |
| Requisitos relacionados | RNF002 |

**Descrição:** Os cabeçalhos HTTP deverão ficar só no `render.yaml`. O servidor local e os testes leem esse arquivo, por meio de `scripts/cabecalhos.js`.

**Justificativa:** Evita que o computador e o Render se comportem de forma diferente.

**Solicitante:** Doces da Jaci (Jaciane, proprietária).

**Prioridade:** ( ) Alta   ( X ) Média   ( ) Baixa

<small>Alta:  deve ter prioridade sobre as outras. Média: deve ser feita depois das de prioridade maior. Baixa: as últimas a serem feitas.</small>

**Material de apoio:** Base de conhecimento de um projeto anterior meu (cabeçalhos, testes, fontes locais).

## Critérios de aceitação (Fit Criterion)

| # | Critério | Como verificar |
|---|---|---|
| 1 | O servidor local envia a mesma CSP do `render.yaml` (menos `upgrade-insecure-requests`). | `npm start` e ver os cabeçalhos (feito em 06/12/2026). |
| 2 | Os testes leem o `render.yaml`. | Teste `render.yaml: cabeçalhos de segurança presentes`. |
| 3 | O Render entrega no ar os mesmos cabeçalhos do `render.yaml`. | MDN HTTP Observatory em docesdajaci.com.br, em 07/12/2026: todos os itens aprovados. |

## Regras de negócio e restrições

- Mudanças neste requisito passam pelos testes antes de publicar.

## Rastreabilidade

| Elemento | Referência |
|---|---|
| Caso de uso | UC03, UC04 |
| Implementação | `render.yaml`, `scripts/cabecalhos.js`, `scripts/servidor.js` |
| Testes automatizados | `render.yaml: cabeçalhos de segurança presentes` |
| Documentos | `docs/seguranca.md` |

## Histórico

| Evento | Data | Responsável | Observação |
|---|---|---|---|
| Solicitação inicial | 05/12/2026 | Doces da Jaci (Jaciane) | Início do projeto (logo e site) |
| Implementação (Revisão 01) | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão do site |
| Ficha registrada (Revisão 03) | 06/12/2026 | Kleber Franzotti das Neves | Documentação Volere |
| Publicação no ar (versão 1.1 da ficha) | 06/12/2026 | Kleber Franzotti das Neves | Site em docesdajaci.com.br |
| Verificação no ar (versão 1.2 da ficha, Revisão 06) | 07/12/2026 | Kleber Franzotti das Neves | MDN HTTP Observatory confirmou os cabeçalhos no site publicado |
| Publicação no ar (versão 1.2 da ficha, Revisão 10) | 14/12/2026 | Kleber Franzotti das Neves | Revisões 06 a 08 publicadas junto com a versão 1.2.1 do site |
| Solicitação de mudança | __/__/____ |  |  |

## Aprovação

| Solicitante (Doces da Jaci – proprietária) | Analista responsável |
|---|---|
| Nome: Jaciane ______________________ | Nome: Kleber Franzotti das Neves |
| Função: proprietária | Função: desenvolvedor responsável |
| Data: ____ / ____ / ______ | Data: ____ / ____ / ______ |
| Assinatura: ______________________ | Assinatura: ______________________ |
