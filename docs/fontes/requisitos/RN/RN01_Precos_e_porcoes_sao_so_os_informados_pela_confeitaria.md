---
rotulo: RN01
---
# Ficha de Especificação de Requisitos

<p class="subtitulo">(baseado no Template Volere)</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Identificação do requisito | RN01 – Preços e porções são só os informados pela confeitaria |
| Tipo de requisito | Regra de negócio |
| Versão / Situação | 1.1 / Implementado e publicado em docesdajaci.com.br (06/12/2026) |
| Caso(s) de uso vinculado(s) | UC01, UC03 |
| Requisitos relacionados | RF001 |

**Descrição:** Todo preço, porção e descrição publicado no site deverá ter sido informado pela confeitaria. Nada é estimado ou copiado de outro material sem confirmação.

**Justificativa:** Preço errado no site gera cobrança diferente do anunciado e desgaste com o cliente. Por isso eu não publico valor que não foi confirmado.

**Solicitante:** Doces da Jaci (Jaciane, proprietária).

**Prioridade:** ( X ) Alta   ( ) Média   ( ) Baixa

<small>Alta:  deve ter prioridade sobre as outras. Média: deve ser feita depois das de prioridade maior. Baixa: as últimas a serem feitas.</small>

**Material de apoio:** Valores informados em 05 e 06/12/2026, registrados em `docs/contexto-projeto.md`.

## Critérios de aceitação (Fit Criterion)

| # | Critério | Como verificar |
|---|---|---|
| 1 | Cada preço do site aparece na lista de produtos do contexto do projeto. | Comparação manual a cada mudança. |

## Regras de negócio e restrições

- Quando houver dúvida, o doce fica sem preço ou fora do site até a confirmação.

## Rastreabilidade

| Elemento | Referência |
|---|---|
| Caso de uso | UC01, UC03 |
| Implementação | `public/index.html` |
| Testes automatizados | `index.html: cada produto tem foto, nome, preço e botão de pedido` (formato) |
| Documentos | `docs/contexto-projeto.md` (seção 4) |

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
