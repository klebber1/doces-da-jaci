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
| Versão / Situação | 1.2 / Implementado e publicado em docesdajaci.com.br (28/12/2026) |
| Caso(s) de uso vinculado(s) | UC01, UC02 |
| Requisitos relacionados | RNF003, RNF009 |

**Descrição:** O site não deverá ter formulário, cadastro, cookies ou rastreadores que identifiquem o visitante. O único contato é o WhatsApp, aberto pelo próprio cliente. A única exceção, desde a versão 1.4.0, é o contador GoatCounter: conta visitas e cliques nos botões do WhatsApp de forma agregada, sem cookies e sem guardar nada no navegador, com aviso no rodapé e na página `privacidade.html`.

**Justificativa:** Sem cookies, o site não precisa de aviso de cookies. Como o contador recebe dados técnicos da visita (inclusive o endereço IP, que ele mantém só na memória por até 8 horas), publiquei um aviso de privacidade curto (LGPD, art. 9º).

**Solicitante:** Doces da Jaci (Jaciane, proprietária).

**Prioridade:** ( X ) Alta   ( ) Média   ( ) Baixa

<small>Alta:  deve ter prioridade sobre as outras. Média: deve ser feita depois das de prioridade maior. Baixa: as últimas a serem feitas.</small>

**Material de apoio:** LGPD (Lei 13.709/2018); ideia de cadastro de novidades adiada em 06/12/2026.

## Critérios de aceitação (Fit Criterion)

| # | Critério | Como verificar |
|---|---|---|
| 1 | Nenhum recurso externo carregado nas páginas. | Teste `nada carregado de outro site`. |
| 2 | Só o script do contador e nenhum formulário. | Testes de script e CSP. |
| 3 | Nenhum cookie e nada guardado no navegador; o WhatsApp abre mesmo com o contador bloqueado. | Testes no navegador `contador: visita e clique, sem cookies` e `contador bloqueado`. |

## Regras de negócio e restrições

- Se o cadastro de novidades voltar, ele precisa de consentimento e texto de privacidade antes de ir ao ar.

## Rastreabilidade

| Elemento | Referência |
|---|---|
| Caso de uso | UC01, UC02 |
| Implementação | `src/` (publicado como `dist/`), `render.yaml` |
| Testes automatizados | `nada carregado de outro site`; `só o script do contador`; testes do contador no navegador |
| Documentos | `docs/seguranca.md` |

## Histórico

| Evento | Data | Responsável | Observação |
|---|---|---|---|
| Solicitação inicial | 05/12/2026 | Doces da Jaci (Jaciane) | Início do projeto (logo e site) |
| Implementação (Revisão 01) | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão do site |
| Ficha registrada (Revisão 03) | 06/12/2026 | Kleber Franzotti das Neves | Documentação Volere |
| Publicação no ar (versão 1.1 da ficha) | 06/12/2026 | Kleber Franzotti das Neves | Site em docesdajaci.com.br |
| Mudança (Revisão 24, versão 1.4.0 do site) | 28/12/2026 | Kleber Franzotti das Neves | Contador GoatCounter sem cookies e aviso de privacidade
| Solicitação de mudança | __/__/____ |  |  |

## Aprovação

| Solicitante (Doces da Jaci – proprietária) | Analista responsável |
|---|---|
| Nome: Jaciane ______________________ | Nome: Kleber Franzotti das Neves |
| Função: proprietária | Função: desenvolvedor responsável |
| Data: ____ / ____ / ______ | Data: ____ / ____ / ______ |
| Assinatura: ______________________ | Assinatura: ______________________ |
