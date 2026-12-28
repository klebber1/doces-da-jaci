---
rotulo: RNF008
---
# Ficha de Especificação de Requisitos

<p class="subtitulo">(baseado no Template Volere)</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Identificação do requisito | RNF008 – Acessibilidade |
| Tipo de requisito | Não funcional |
| Versão / Situação | 1.4 / Implementado (correções da varredura, Revisão 22, 28/12/2026) |
| Caso(s) de uso vinculado(s) | UC01, UC02 |
| Requisitos relacionados | — |

**Descrição:** Textos com contraste mínimo de 4,5:1 (botões e preços em `#B85A2C`, 4,6:1; textos em `#5B3A29`), toda imagem com descrição, foco visível pelo teclado, texto para leitores de tela nos botões só com ícone e animações desligadas para quem pede "reduzir movimento".

**Justificativa:** Todo cliente precisa conseguir ler os preços e pedir, inclusive quem usa leitor de tela ou enxerga pouco.

**Solicitante:** Doces da Jaci (Jaciane, proprietária).

**Prioridade:** ( ) Alta   ( X ) Média   ( ) Baixa

<small>Alta:  deve ter prioridade sobre as outras. Média: deve ser feita depois das de prioridade maior. Baixa: as últimas a serem feitas.</small>

**Material de apoio:** Base de conhecimento de um projeto anterior meu (cabeçalhos, testes, fontes locais).

## Critérios de aceitação (Fit Criterion)

| # | Critério | Como verificar |
|---|---|---|
| 1 | Toda imagem tem `alt`. | Teste `toda imagem tem alt, largura e altura`. |
| 2 | Contraste mínimo 4,5:1 nos botões e preços. | Cálculo de contraste das cores (feito na Revisão 01). |

## Regras de negócio e restrições

- Mudanças neste requisito passam pelos testes antes de publicar.

## Rastreabilidade

| Elemento | Referência |
|---|---|
| Caso de uso | UC01, UC02 |
| Implementação | `src/css/`, `src/index.html` |
| Testes automatizados | `toda imagem tem alt, largura e altura`; CT22; CN01 a CN09 (axe-core) |
| Documentos | README (seção 8) |

## Histórico

| Evento | Data | Responsável | Observação |
|---|---|---|---|
| Solicitação inicial | 05/12/2026 | Doces da Jaci (Jaciane) | Início do projeto (logo e site) |
| Implementação (Revisão 01) | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão do site |
| Ficha registrada (Revisão 03) | 06/12/2026 | Kleber Franzotti das Neves | Documentação Volere |
| Publicação no ar (versão 1.1 da ficha) | 06/12/2026 | Kleber Franzotti das Neves | Site em docesdajaci.com.br |
| Mudança (versão 1.2 da ficha, Revisão 13) | 15/12/2026 | Kleber Franzotti das Neves | Carrossel com parada para "reduzir movimento"; limite da WCAG 2.2.2 aceito |
| Mudança (versão 1.3 da ficha, Revisão 14) | 15/12/2026 | Kleber Franzotti das Neves | Carrossel retirado; o limite da WCAG 2.2.2 deixou de existir |
| Revisão 22 (versão 1.3.0 do site) | 28/12/2026 | Kleber Franzotti das Neves | Nome do botão do topo no celular, link Pular para o cardápio, preço lido depois do nome, aviso de nova aba, botão redondo no rodapé e visível no alto contraste; testes com axe-core |
| Solicitação de mudança | __/__/____ |  |  |

## Aprovação

| Solicitante (Doces da Jaci – proprietária) | Analista responsável |
|---|---|
| Nome: Jaciane ______________________ | Nome: Kleber Franzotti das Neves |
| Função: proprietária | Função: desenvolvedor responsável |
| Data: ____ / ____ / ______ | Data: ____ / ____ / ______ |
| Assinatura: ______________________ | Assinatura: ______________________ |
