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
| Versão / Situação | 1.1 / Implementado e publicado em docesdajaci.com.br (06/12/2026) |
| Caso(s) de uso vinculado(s) | UC03, UC04 |
| Requisitos relacionados | — |

**Descrição:** Todo código deverá ser comentado linha a linha, em primeira pessoa. Toda a documentação deverá ter a fonte editável (Markdown e Mermaid) guardada junto com os PDFs e diagramas gerados, e um comando que gera tudo de novo.

**Justificativa:** Qualquer pessoa (ou eu mesmo, meses depois) precisa entender e alterar o site sem adivinhar.

**Solicitante:** Doces da Jaci (Jaciane, proprietária).

**Prioridade:** ( ) Alta   ( X ) Média   ( ) Baixa

<small>Alta:  deve ter prioridade sobre as outras. Média: deve ser feita depois das de prioridade maior. Baixa: as últimas a serem feitas.</small>

**Material de apoio:** Lição do Spin: guardar a fonte editável junto com o PDF.

## Critérios de aceitação (Fit Criterion)

| # | Critério | Como verificar |
|---|---|---|
| 1 | Cada arquivo de código tem comentários explicando cada linha. | Revisão do código (feita na Revisão 03). |
| 2 | Os PDFs e diagramas são gerados a partir de `docs/fontes/` e `docs/diagramas/fontes/`. | `npm run tudo` em `ferramentas/documentacao/`. |

## Regras de negócio e restrições

- Mudanças neste requisito passam pelos testes antes de publicar.

## Rastreabilidade

| Elemento | Referência |
|---|---|
| Caso de uso | UC03, UC04 |
| Implementação | todo o projeto; `ferramentas/documentacao/` |
| Testes automatizados | — |
| Documentos | DOC-55 (guia de contribuição) |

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
