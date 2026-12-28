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
| Versão / Situação | 1.3 / Implementado e publicado em docesdajaci.com.br (28/12/2026) |
| Caso(s) de uso vinculado(s) | UC01, UC02 |
| Requisitos relacionados | RN04, RNF003 |

**Descrição:** O site não deverá identificar visitantes (RN04). O contador GoatCounter (desde a versão 1.4.0) não usa cookies e guarda só números agregados. A página `privacidade.html` informa a responsável (Jaciane Nunes Souza Franzotti), o contato (bolosedocesdajaci@gmail.com), o que o contador coleta, que os dados dos pedidos pelo WhatsApp ficam guardados por até 12 meses e os direitos do titular. Se um dia o site tiver formulário, cadastro, pagamento ou cookies, o aviso precisa ser revisto e, se for o caso, pedir consentimento antes de publicar.

**Justificativa:** Cumprir a LGPD sem burocracia enquanto o site não coleta nada.

**Solicitante:** Doces da Jaci (Jaciane, proprietária).

**Prioridade:** ( X ) Alta   ( ) Média   ( ) Baixa

<small>Alta:  deve ter prioridade sobre as outras. Média: deve ser feita depois das de prioridade maior. Baixa: as últimas a serem feitas.</small>

**Material de apoio:** Base de conhecimento de um projeto anterior meu (cabeçalhos, testes, fontes locais).

## Critérios de aceitação (Fit Criterion)

| # | Critério | Como verificar |
|---|---|---|
| 1 | Sem formulário, cookies ou recursos externos. | Testes de CSP, JavaScript e recursos externos. |
| 2 | O site no ar não grava cookies. | MDN HTTP Observatory em 07/12/2026: "No cookies detected"; desde a versão 1.4.0, teste no navegador `contador: visita e clique, sem cookies`. |
| 3 | Aviso de privacidade publicado e ligado no rodapé. | Teste `privacidade: aviso publicado e ligado ao rodapé`. |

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
| Mudança (Revisão 24, versão 1.4.0 do site) | 28/12/2026 | Kleber Franzotti das Neves | Contador sem cookies e aviso de privacidade com responsável, contato e prazo de guarda
| Solicitação de mudança | __/__/____ |  |  |

## Aprovação

| Solicitante (Doces da Jaci – proprietária) | Analista responsável |
|---|---|
| Nome: Jaciane ______________________ | Nome: Kleber Franzotti das Neves |
| Função: proprietária | Função: desenvolvedor responsável |
| Data: ____ / ____ / ______ | Data: ____ / ____ / ______ |
| Assinatura: ______________________ | Assinatura: ______________________ |
