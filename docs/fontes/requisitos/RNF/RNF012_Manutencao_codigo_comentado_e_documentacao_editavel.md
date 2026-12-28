---
rotulo: RNF012
---
# Ficha de Especificação de Requisitos

<p class="subtitulo">(baseado no Template Volere)</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Identificação do requisito | RNF012 – Manutenção: código comentado e documentação editável |
| Tipo de requisito | Não funcional |
| Versão / Situação | 1.2 / Implementado (comentários pertinentes e PDFs fora do Git, Revisão 22, 28/12/2026) |
| Caso(s) de uso vinculado(s) | UC03, UC04 |
| Requisitos relacionados | — |

**Descrição:** O código deverá ter os comentários necessários e pertinentes, em primeira pessoa (até 27/12/2026 a regra era comentar cada linha; mudou a pedido meu, para deixar o código mais leve). O site publicado não leva comentários. Toda a documentação deverá ter a fonte editável (Markdown e Mermaid) no repositório e um comando que gera tudo de novo; os PDFs e os PNG gerados vão nas entregas de cada revisão, fora do Git.

**Justificativa:** Qualquer pessoa (ou eu mesmo, meses depois) precisa entender e alterar o site sem adivinhar.

**Solicitante:** Doces da Jaci (Jaciane, proprietária).

**Prioridade:** ( ) Alta   ( X ) Média   ( ) Baixa

<small>Alta:  deve ter prioridade sobre as outras. Média: deve ser feita depois das de prioridade maior. Baixa: as últimas a serem feitas.</small>

**Material de apoio:** Lição de um projeto anterior: guardar a fonte editável junto com o PDF.

## Critérios de aceitação (Fit Criterion)

| # | Critério | Como verificar |
|---|---|---|
| 1 | Cada arquivo de código explica o que não é óbvio, sem comentar o que o próprio código já diz. | Revisão do código (feita na Revisão 22). |
| 2 | Os PDFs e diagramas são gerados a partir de `docs/fontes/` e `docs/diagramas/fontes/`. | `npm run tudo` em `ferramentas/documentacao/`. |
| 3 | O site publicado não tem comentários. | Teste CT17. |

## Regras de negócio e restrições

- Mudanças neste requisito passam pelos testes antes de publicar.

## Rastreabilidade

| Elemento | Referência |
|---|---|
| Caso de uso | UC03, UC04 |
| Implementação | todo o projeto; `ferramentas/documentacao/` |
| Testes automatizados | CT17 (`dist/` sem comentários) |
| Documentos | DOC-55 (guia de contribuição) |

## Histórico

| Evento | Data | Responsável | Observação |
|---|---|---|---|
| Solicitação inicial | 05/12/2026 | Doces da Jaci (Jaciane) | Início do projeto (logo e site) |
| Implementação (Revisão 01) | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão do site |
| Ficha registrada (Revisão 03) | 06/12/2026 | Kleber Franzotti das Neves | Documentação Volere |
| Publicação no ar (versão 1.1 da ficha) | 06/12/2026 | Kleber Franzotti das Neves | Site em docesdajaci.com.br |
| Revisão 22 (versão 1.3.0 do site) | 28/12/2026 | Kleber Franzotti das Neves | Comentários só os pertinentes; PDFs e PNG fora do Git |
| Solicitação de mudança | __/__/____ |  |  |

## Aprovação

| Solicitante (Doces da Jaci – proprietária) | Analista responsável |
|---|---|
| Nome: Jaciane ______________________ | Nome: Kleber Franzotti das Neves |
| Função: proprietária | Função: desenvolvedor responsável |
| Data: ____ / ____ / ______ | Data: ____ / ____ / ______ |
| Assinatura: ______________________ | Assinatura: ______________________ |
