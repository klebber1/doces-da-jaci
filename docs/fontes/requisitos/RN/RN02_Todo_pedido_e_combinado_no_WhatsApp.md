---
rotulo: RN02
---
# Ficha de Especificação de Requisitos

<p class="subtitulo">(baseado no Template Volere)</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Identificação do requisito | RN02 – Todo pedido é combinado no WhatsApp |
| Tipo de requisito | Regra de negócio |
| Versão / Situação | 1.1 / Implementado e publicado em docesdajaci.com.br (06/12/2026) |
| Caso(s) de uso vinculado(s) | UC02 |
| Requisitos relacionados | RF002 |

**Descrição:** O site é só uma vitrine: não tem carrinho, cadastro, formulário nem pagamento. Quantidade, entrega, data e forma de pagamento são combinadas na conversa do WhatsApp.

**Justificativa:** É assim que a confeitaria já trabalha, e isso mantém o site simples, barato e sem dados pessoais.

**Solicitante:** Doces da Jaci (Jaciane, proprietária).

**Prioridade:** ( X ) Alta   ( ) Média   ( ) Baixa

<small>Alta:  deve ter prioridade sobre as outras. Média: deve ser feita depois das de prioridade maior. Baixa: as últimas a serem feitas.</small>

**Material de apoio:** Decisão do início do projeto (05/12/2026).

## Critérios de aceitação (Fit Criterion)

| # | Critério | Como verificar |
|---|---|---|
| 1 | O site não tem formulário nem pagamento. | CSP `form-action 'none'`; teste de ausência de JavaScript. |

## Regras de negócio e restrições

- Se um dia houver loja ou formulário, será preciso rever segurança e LGPD (Política de Privacidade).

## Rastreabilidade

| Elemento | Referência |
|---|---|
| Caso de uso | UC02 |
| Implementação | `src/index.html`, `render.yaml` (CSP) |
| Testes automatizados | `só o script do contador`; `render.yaml: cabeçalhos de segurança presentes`; CN12 (WhatsApp abre com o contador bloqueado) |
| Documentos | `docs/seguranca.md` |

## Histórico

| Evento | Data | Responsável | Observação |
|---|---|---|---|
| Solicitação inicial | 05/12/2026 | Doces da Jaci (Jaciane) | Início do projeto (logo e site) |
| Implementação (Revisão 01) | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão do site |
| Ficha registrada (Revisão 03) | 06/12/2026 | Kleber Franzotti das Neves | Documentação Volere |
| Publicação no ar (versão 1.1 da ficha) | 06/12/2026 | Kleber Franzotti das Neves | Site em docesdajaci.com.br |
| Mudança (Revisão 24, versão 1.4.0 do site) | 28/12/2026 | Kleber Franzotti das Neves | Testes: o WhatsApp abre mesmo com o contador bloqueado |
| Solicitação de mudança | __/__/____ |  |  |

## Aprovação

| Solicitante (Doces da Jaci – proprietária) | Analista responsável |
|---|---|
| Nome: Jaciane ______________________ | Nome: Kleber Franzotti das Neves |
| Função: proprietária | Função: desenvolvedor responsável |
| Data: ____ / ____ / ______ | Data: ____ / ____ / ______ |
| Assinatura: ______________________ | Assinatura: ______________________ |
