---
rotulo: RF001
---
# Ficha de Especificação de Requisitos

<p class="subtitulo">(baseado no Template Volere)</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Identificação do requisito | RF001 – Vitrine dos doces com foto, porção e preço |
| Tipo de requisito | Funcional |
| Versão / Situação | 1.10 / Implementado (fotos e textos dos bolos, Revisão 20, 27/12/2026) |
| Caso(s) de uso vinculado(s) | UC01 – Consultar doces |
| Requisitos relacionados | RF002, RF006, RN01, RNF004, RNF007, RNF008 |

**Descrição:** O site deverá exibir, no cardápio da página inicial ("Nosso cardápio"), um cartão para cada doce à venda, agrupado por categoria (Bolos, Bolo gelado e Travessas), com foto, nome, descrição (quando houver), quantas pessoas serve e preço em reais. Uma barra de categorias, presa no alto da tela, leva a cada categoria e ao passo a passo "Como pedir". Hoje são 5 doces: bolo de fubá ("Simples, com erva-doce ou com calda de goiabada."), bolo de cenoura ("Cobertura de brigadeiro ou casquinha durinha. Também na versão formigueiro."), bolo de laranja ("Com ou sem calda.") e bolo mousse de limão ("Com raspas de limão."), a R$ 25,00 cada, servem de 4 a 6 pessoas (nomes e descrições desde a Revisão 20, 27/12/2026) e o bolo de coco gelado (R$ 12,00 a unidade, na categoria Bolo gelado). A categoria Travessas (desde a Revisão 18, 27/12/2026) mostra a travessa de uva, a travessa de morango e a torta de limão, sob encomenda, com a etiqueta "a partir de R$ 50,00" junto da foto (desde a Revisão 19, para atender à Lei 10.962/2004, que pede o preço junto da imagem do produto); o valor final é combinado pelo WhatsApp. As encomendas de Natal saíram do site na Revisão 15 (22/12/2026), depois do prazo de 20/12/2026. A página também tem um destaque no topo com a frase "Feitos com amor para adoçar sua vida!" e fotos dos bolos.

**Justificativa:** A confeitaria precisa de um lugar único, fácil de compartilhar, onde o cliente vê o que existe e quanto custa antes de chamar no WhatsApp. Isso reduz perguntas repetidas e deixa o pedido mais rápido.

**Solicitante:** Doces da Jaci (Jaciane, proprietária).

**Prioridade:** ( X ) Alta   ( ) Média   ( ) Baixa

<small>Alta:  deve ter prioridade sobre as outras. Média: deve ser feita depois das de prioridade maior. Baixa: as últimas a serem feitas.</small>

**Material de apoio:** Fotos originais tiradas pela confeitaria (com o fundo removido em algumas); logo e paleta de cores; layout "Vitrine" (A), escolhido em 06/12/2026 entre 3 opções; cardápio "Cartões por categoria", escolhido em 14/12/2026 entre 3 propostas.

## Critérios de aceitação (Fit Criterion)

| # | Critério | Como verificar |
|---|---|---|
| 1 | O cardápio mostra os 8 cartões (4 bolos, o bolo de coco gelado e 3 travessas) nas categorias Bolos, Bolo gelado e Travessas, cada um com foto, nome e preço (nas travessas, "a partir de R$ 50,00"). | Teste `index.html: cada produto tem foto, nome, preço e botão de pedido`; abrir o site. |
| 2 | Preços no formato R$ 00,00, iguais aos informados pela confeitaria. | Teste automático do formato; conferência visual com a lista do contexto do projeto. |
| 3 | Toda foto tem descrição (alt), largura e altura. | Teste `toda imagem tem alt, largura e altura`. |
| 4 | Em telas de 390, 768 e 1366 px a página não tem rolagem lateral; no celular, só a fileira de bolos rola para o lado (carrossel). | Conferência no Chromium (feita em 14/12/2026). |

## Regras de negócio e restrições

- Preços e porções são só os informados pela confeitaria (RN01).
- Fotos em `.webp`, até 900 px no lado maior; foto trocada ganha nome novo (cache de 7 dias).
- Sem estilo dentro do HTML (exigência da CSP, RNF002).

## Rastreabilidade

| Elemento | Referência |
|---|---|
| Caso de uso | UC01 – Consultar doces |
| Implementação | `src/index.html` e `src/dados/cardapio.json` (seções `#bolos`, `#bolo-gelado`, `#travessas` e `#como-pedir`), `src/css/` (classes `categorias`, `categoria`, `cartoes`, `produto`, `opcao` e `passos`), `src/img/` |
| Testes automatizados | `index.html: cada produto tem foto, nome, preço e botão de pedido`; `toda imagem tem alt, largura e altura` |
| Documentos | README (seção 6), `docs/guia-de-manutencao.md` |

## Histórico

| Evento | Data | Responsável | Observação |
|---|---|---|---|
| Solicitação inicial | 05/12/2026 | Doces da Jaci (Jaciane) | Início do projeto (logo e site) |
| Implementação (Revisão 01) | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão do site |
| Ficha registrada (Revisão 03) | 06/12/2026 | Kleber Franzotti das Neves | Documentação Volere |
| Publicação no ar (versão 1.1 da ficha) | 06/12/2026 | Kleber Franzotti das Neves | Site em docesdajaci.com.br |
| Mudança: cardápio por categorias (versão 1.2 da ficha, Revisão 09) | 14/12/2026 | Kleber Franzotti das Neves | Layout "Cartões por categoria" |
| Mudança (versão 1.3 da ficha, Revisão 12) | 15/12/2026 | Kleber Franzotti das Neves | Encomendas de Natal no lugar do cartão da travessa de uva |
| Mudança (versão 1.4 da ficha, Revisão 13) | 15/12/2026 | Kleber Franzotti das Neves | Carrossel das encomendas de Natal |
| Mudança (versão 1.5 da ficha, Revisão 14) | 15/12/2026 | Kleber Franzotti das Neves | Carrossel retirado; só a foto da travessa de uva |
| Mudança (versão 1.6 da ficha, Revisão 15) | 22/12/2026 | Kleber Franzotti das Neves | Encomendas de Natal retiradas; bolo de coco gelado incluído |
| Mudança (versão 1.7 da ficha, Revisão 17) | 27/12/2026 | Kleber Franzotti das Neves | Bolos a R$ 25,00 e bolo de coco gelado a R$ 12,00 |
| Mudança (versão 1.8 da ficha, Revisão 18) | 27/12/2026 | Kleber Franzotti das Neves | Travessas só por encomenda, com preço sob consulta |
| Mudança (versão 1.9 da ficha, Revisão 19) | 27/12/2026 | Kleber Franzotti das Neves | Travessas com preço a partir de R$ 50,00 (Lei 10.962/2004) |
| Mudança (versão 1.10 da ficha, Revisão 20) | 27/12/2026 | Kleber Franzotti das Neves | Fotos novas de laranja e limão; nomes e descrições dos bolos |
| Solicitação de mudança | __/__/____ |  |  |

## Aprovação

| Solicitante (Doces da Jaci – proprietária) | Analista responsável |
|---|---|
| Nome: Jaciane ______________________ | Nome: Kleber Franzotti das Neves |
| Função: proprietária | Função: desenvolvedor responsável |
| Data: ____ / ____ / ______ | Data: ____ / ____ / ______ |
| Assinatura: ______________________ | Assinatura: ______________________ |
