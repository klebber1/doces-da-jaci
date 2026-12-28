---
rotulo: RN04
---
# Ficha de Especificação de Requisitos

<p class="subtitulo">(baseado no Template Volere)</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Identificação do requisito | RN04 – O site não coleta dados pessoais |
| Tipo de requisito | Regra de negócio |
| Versão / Situação | 1.1 / Implementado e publicado em docesdajaci.com.br (06/12/2026) |
| Caso(s) de uso vinculado(s) | UC01, UC02 |
| Requisitos relacionados | RNF003, RNF009 |

**Descrição:** O site não deverá ter formulário, cadastro, cookies, rastreadores ou serviços de terceiros que recebam dados de visitantes. O único contato é o WhatsApp, aberto pelo próprio cliente.

**Justificativa:** Sem coleta de dados, o site não precisa de aviso de cookies nem de Política de Privacidade, e não há dado para vazar.

**Solicitante:** Doces da Jaci (Jaciane, proprietária).

**Prioridade:** ( X ) Alta   ( ) Média   ( ) Baixa

<small>Alta:  deve ter prioridade sobre as outras. Média: deve ser feita depois das de prioridade maior. Baixa: as últimas a serem feitas.</small>

**Material de apoio:** LGPD (Lei 13.709/2018); ideia de cadastro de novidades adiada em 06/12/2026.

## Critérios de aceitação (Fit Criterion)

| # | Critério | Como verificar |
|---|---|---|
| 1 | Nenhum recurso externo carregado nas páginas. | Teste `nada carregado de outro site`. |
| 2 | Sem JavaScript e sem formulário. | Testes de JavaScript e CSP. |

## Regras de negócio e restrições

- Se o cadastro de novidades voltar, ele precisa de consentimento e texto de privacidade antes de ir ao ar.

## Rastreabilidade

| Elemento | Referência |
|---|---|
| Caso de uso | UC01, UC02 |
| Implementação | `src/` (publicado como `dist/`), `render.yaml` |
| Testes automatizados | `nada carregado de outro site`; `sem JavaScript` |
| Documentos | `docs/seguranca.md` |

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
