---
rotulo: UC01
---
# Ficha de Caso de Uso

<p class="subtitulo">(descrição textual e diagrama de fluxo)</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Identificação do caso de uso | UC01 – Consultar doces |
| Versão / Situação | 1.9 / Implementado (fotos e textos dos bolos, Revisão 20, 27/12/2026) |
| Ator principal | Cliente (visitante) |
| Atores secundários | Nenhum |
| Requisitos funcionais | RF001, RF004, RF005, RF006 |
| Regras de negócio | RN01, RN04 |
| Requisitos não funcionais | RNF003, RNF004, RNF007, RNF008 |

**Resumo:** O cliente abre o site, vê os doces com foto, porção e preço e decide se vai pedir.

**Gatilho:** O cliente recebe ou encontra o link docesdajaci.com.br (WhatsApp, indicação ou Google).

**Pré-condições:** Site publicado e no ar.

**Pós-condições:** O cliente conhece os doces e os preços e pode seguir para o pedido (UC02).

## Fluxo principal

1. O cliente abre a página inicial.
2. O site mostra o topo (logo e botão do WhatsApp) e o destaque com a frase e as fotos.
3. O cliente rola até "Nosso cardápio" ou toca numa categoria da barra de categorias (Bolos, Bolo gelado, Travessas ou Como pedir).
4. O site mostra os 8 cartões com foto, nome e preço, agrupados em Bolos, Bolo gelado e Travessas; o bolo de coco gelado mostra o preço da unidade e as travessas mostram "a partir de R$ 50,00".
5. O cliente decide pedir (UC02) ou sai do site.

## Fluxos alternativos

- A1 – Celular: os bolos aparecem num carrossel que o cliente arrasta para o lado; o bolo de coco gelado fica embaixo, na categoria Bolo gelado, e as travessas também aparecem num carrossel; o botão flutuante do WhatsApp fica sempre visível.
- A2 – Link compartilhado: o cliente vê antes a prévia (logo e título) no WhatsApp e então abre o site.

## Fluxos de exceção

- E1 – Endereço errado: o site mostra a página 404 com o botão "Ver os doces" (RF004).
- E2 – Se um produto sazonal continuar no site depois do prazo, o cliente vê um prazo vencido: por isso a RN03 manda retirá-lo (foi o que fiz com as encomendas de Natal em 22/12/2026).

<div class="quebra"></div>

## Diagrama de fluxo do UC01

![Diagrama de fluxo do UC01](../../../diagramas/png/UC01_fluxo.png)

<p class="legenda">Fonte editável: docs/diagramas/fontes/UC01_fluxo.mmd</p>

## Informações complementares

| Item | Descrição |
|---|---|
| Telas | Página inicial, página 404 |
| Frequência de uso | Alta (porta de entrada do site) |
| Observações | Os dados vêm do `src/dados/cardapio.json`, montados na construção; não há banco. |
| Testes | `tests/unidade/site.test.js` (28 testes) e `tests/navegador/navegador.js` (9) |

## Histórico

| Evento | Data | Responsável | Observação |
|---|---|---|---|
| Solicitação inicial | 05/12/2026 | Doces da Jaci (Jaciane) | Início do projeto (logo e site) |
| Implementação (Revisão 01) | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão do site |
| Ficha registrada (Revisão 03) | 06/12/2026 | Kleber Franzotti das Neves | Documentação Volere |
| Publicação no ar (versão 1.1 da ficha) | 06/12/2026 | Kleber Franzotti das Neves | Site em docesdajaci.com.br |
| Mudança: cardápio por categorias (versão 1.2 da ficha, Revisão 09) | 14/12/2026 | Kleber Franzotti das Neves | Barra de categorias e carrossel no celular |
| Mudança (versão 1.3 da ficha, Revisão 12) | 15/12/2026 | Kleber Franzotti das Neves | Encomendas de Natal na categoria Travessas |
| Mudança (versão 1.4 da ficha, Revisão 13) | 15/12/2026 | Kleber Franzotti das Neves | Carrossel das encomendas de Natal |
| Mudança (versão 1.5 da ficha, Revisão 14) | 15/12/2026 | Kleber Franzotti das Neves | Carrossel retirado |
| Mudança (versão 1.6 da ficha, Revisão 15) | 22/12/2026 | Kleber Franzotti das Neves | Encomendas de Natal retiradas; bolo de coco gelado incluído |
| Mudança (versão 1.7 da ficha, Revisão 18) | 27/12/2026 | Kleber Franzotti das Neves | Travessas só por encomenda, com preço sob consulta |
| Mudança (versão 1.8 da ficha, Revisão 19) | 27/12/2026 | Kleber Franzotti das Neves | Travessas com preço a partir de R$ 50,00 (Lei 10.962/2004) |
| Mudança (versão 1.9 da ficha, Revisão 20) | 27/12/2026 | Kleber Franzotti das Neves | Fotos novas de laranja e limão; nomes e descrições dos bolos |
| Solicitação de mudança | __/__/____ |  |  |

## Aprovação

| Solicitante (Doces da Jaci – proprietária) | Analista responsável |
|---|---|
| Nome: Jaciane ______________________ | Nome: Kleber Franzotti das Neves |
| Função: proprietária | Função: desenvolvedor responsável |
| Data: ____ / ____ / ______ | Data: ____ / ____ / ______ |
| Assinatura: ______________________ | Assinatura: ______________________ |
