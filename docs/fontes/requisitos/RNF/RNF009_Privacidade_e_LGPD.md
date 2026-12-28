---
rotulo: RNF009
---
# Ficha de Especificação de Requisitos

<p class="subtitulo">(baseado no Template Volere)</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Identificação do requisito | RNF009 – Privacidade e LGPD |
| Tipo de requisito | Não funcional |
| Versão / Situação | 1.2 / Implementado e publicado em docesdajaci.com.br (06/12/2026); conferido no ar em 07/12/2026 |
| Caso(s) de uso vinculado(s) | UC01, UC02 |
| Requisitos relacionados | RN04, RNF003 |

**Descrição:** O site não deverá tratar dados pessoais (RN04). Se um dia tiver formulário, cadastro ou pagamento, será obrigatório criar Política de Privacidade e pedir consentimento antes de publicar.

**Justificativa:** Cumprir a LGPD sem burocracia enquanto o site não coleta nada.

**Solicitante:** Doces da Jaci (Jaciane, proprietária).

**Prioridade:** ( X ) Alta   ( ) Média   ( ) Baixa

<small>Alta:  deve ter prioridade sobre as outras. Média: deve ser feita depois das de prioridade maior. Baixa: as últimas a serem feitas.</small>

**Material de apoio:** Base de conhecimento do Spin Educação (cabeçalhos, testes, fontes locais).

## Critérios de aceitação (Fit Criterion)

| # | Critério | Como verificar |
|---|---|---|
| 1 | Sem formulário, cookies ou recursos externos. | Testes de CSP, JavaScript e recursos externos. |
| 2 | O site no ar não grava cookies. | MDN HTTP Observatory em 07/12/2026: "No cookies detected". |

## Regras de negócio e restrições

- Mudanças neste requisito passam pelos testes antes de publicar.

## Rastreabilidade

| Elemento | Referência |
|---|---|
| Caso de uso | UC01, UC02 |
| Implementação | `src/` (publicado como `dist/`), `render.yaml` |
| Testes automatizados | 3 testes citados |
| Documentos | `docs/contexto-projeto.md` (pendências) |

## Histórico

| Evento | Data | Responsável | Observação |
|---|---|---|---|
| Solicitação inicial | 05/12/2026 | Doces da Jaci (Jaciane) | Início do projeto (logo e site) |
| Implementação (Revisão 01) | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão do site |
| Ficha registrada (Revisão 03) | 06/12/2026 | Kleber Franzotti das Neves | Documentação Volere |
| Publicação no ar (versão 1.1 da ficha) | 06/12/2026 | Kleber Franzotti das Neves | Site em docesdajaci.com.br |
| Verificação no ar (versão 1.2 da ficha, Revisão 06) | 07/12/2026 | Kleber Franzotti das Neves | MDN HTTP Observatory confirmou que o site não grava cookies |
| Publicação no ar (versão 1.2 da ficha, Revisão 10) | 14/12/2026 | Kleber Franzotti das Neves | Revisões 06 a 08 publicadas junto com a versão 1.2.1 do site |
| Solicitação de mudança | __/__/____ |  |  |

## Aprovação

| Solicitante (Doces da Jaci – proprietária) | Analista responsável |
|---|---|
| Nome: Jaciane ______________________ | Nome: Kleber Franzotti das Neves |
| Função: proprietária | Função: desenvolvedor responsável |
| Data: ____ / ____ / ______ | Data: ____ / ____ / ______ |
| Assinatura: ______________________ | Assinatura: ______________________ |
