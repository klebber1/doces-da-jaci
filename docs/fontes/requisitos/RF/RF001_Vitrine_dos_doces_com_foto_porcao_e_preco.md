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
| Versão / Situação | 1.4 / Implementado (carrossel das encomendas de Natal, Revisão 13, 15/12/2026) |
| Caso(s) de uso vinculado(s) | UC01 – Consultar doces |
| Requisitos relacionados | RF002, RF006, RN01, RNF004, RNF007, RNF008 |

**Descrição:** O site deverá exibir, no cardápio da página inicial ("Nosso cardápio"), um cartão para cada doce à venda, agrupado por categoria (Bolos e Travessas), com foto, nome, descrição (quando houver), quantas pessoas serve e preço em reais. Uma barra de categorias, presa no alto da tela, leva a cada categoria e ao passo a passo "Como pedir". Hoje são 5 doces: bolo de fubá com cobertura de goiabada, bolo de cenoura com cobertura de chocolate, bolo de laranja e bolo de limão (R$ 24,90 cada, servem de 4 a 6 pessoas) e um cartão de encomendas de Natal até 20/12/2026 (travessa de uva, travessa de morango e torta de limão; 1 L R$ 70,00, serve de 4 a 6 pessoas; 2 L R$ 140,00, serve de 10 a 14 pessoas). No cartão das encomendas de Natal, a foto é um carrossel que desliza a cada 1 segundo entre a foto da travessa de uva e as ilustrações da travessa de morango e da torta de limão. A página também tem um destaque no topo com a frase "Feitos com amor para adoçar sua vida!" e fotos dos bolos.

**Justificativa:** A confeitaria precisa de um lugar único, fácil de compartilhar, onde o cliente vê o que existe e quanto custa antes de chamar no WhatsApp. Isso reduz perguntas repetidas e deixa o pedido mais rápido.

**Solicitante:** Doces da Jaci (Jaciane, proprietária).

**Prioridade:** ( X ) Alta   ( ) Média   ( ) Baixa

<small>Alta:  deve ter prioridade sobre as outras. Média: deve ser feita depois das de prioridade maior. Baixa: as últimas a serem feitas.</small>

**Material de apoio:** Fotos originais tiradas pela confeitaria (com o fundo removido em algumas); logo e paleta de cores; layout "Vitrine" (A), escolhido em 06/12/2026 entre 3 opções; cardápio "Cartões por categoria", escolhido em 14/12/2026 entre 3 propostas.

## Critérios de aceitação (Fit Criterion)

| # | Critério | Como verificar |
|---|---|---|
| 1 | O cardápio mostra os 5 cartões (4 bolos e as encomendas de Natal) nas categorias Bolos e Travessas, cada um com foto, nome, porção e preço. | Teste `index.html: cada produto tem foto, nome, preço e botão de pedido`; abrir o site. |
| 2 | Preços no formato R$ 00,00, iguais aos informados pela confeitaria. | Teste automático do formato; conferência visual com a lista do contexto do projeto. |
| 3 | Toda foto tem descrição (alt), largura e altura. | Teste `toda imagem tem alt, largura e altura`. |
| 4 | Em telas de 390, 768 e 1366 px a página não tem rolagem lateral; no celular, só a fileira de bolos rola para o lado (carrossel). | Conferência no Chromium (feita em 14/12/2026). |
| 5 | O cartão das encomendas de Natal mostra as três imagens, uma de cada vez, deslizando para o lado a cada 1 segundo. | Teste `carrossel das travessas: três imagens, animação de deslizar e parada para reduzir movimento` (CT17); abrir o site. |

## Regras de negócio e restrições

- Preços e porções são só os informados pela confeitaria (RN01).
- Fotos em `.webp`, até 900 px no lado maior; foto trocada ganha nome novo (cache de 7 dias).
- Sem estilo dentro do HTML (exigência da CSP, RNF002).

## Rastreabilidade

| Elemento | Referência |
|---|---|
| Caso de uso | UC01 – Consultar doces |
| Implementação | `public/index.html` (seções `#bolos`, `#travessas` e `#como-pedir`), `public/css/estilo.css` (classes `categorias`, `categoria`, `cartoes`, `produto`, `opcao` e `passos`), `public/img/` |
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
| Solicitação de mudança | __/__/____ |  |  |

## Aprovação

| Solicitante (Doces da Jaci – proprietária) | Analista responsável |
|---|---|
| Nome: Jaciane ______________________ | Nome: Kleber Franzotti das Neves |
| Função: proprietária | Função: desenvolvedor responsável |
| Data: ____ / ____ / ______ | Data: ____ / ____ / ______ |
| Assinatura: ______________________ | Assinatura: ______________________ |
