---
rotulo: UC02
---
# Ficha de Caso de Uso

<p class="subtitulo">(descrição textual e diagrama de fluxo)</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Identificação do caso de uso | UC02 – Pedir pelo WhatsApp |
| Versão / Situação | 1.6 / Implementado (Revisão 20, 27/12/2026) |
| Ator principal | Cliente (visitante) |
| Atores secundários | Confeitaria (atendimento no WhatsApp) |
| Requisitos funcionais | RF002, RF003 |
| Regras de negócio | RN02, RN04 |
| Requisitos não funcionais | RNF001, RNF002 |

**Resumo:** O cliente escolhe um doce e toca em "Pedir pelo WhatsApp"; a conversa abre com a mensagem pronta e o pedido é combinado com a confeitaria.

**Gatilho:** O cliente decide pedir um doce (fim do UC01).

**Pré-condições:** O cliente tem WhatsApp (aplicativo ou WhatsApp Web).

**Pós-condições:** A confeitaria recebe a mensagem com o nome do doce. O site não guarda nada.

## Fluxo principal

1. O cliente toca em "Pedir pelo WhatsApp" no cartão do doce.
2. O navegador abre o link `wa.me/5519999457219` com a mensagem "Olá! Quero pedir: &lt;doce&gt;". Nos bolos de fubá e de cenoura, a mensagem termina com "Versão: " e, no bolo de laranja, com "Com ou sem calda? ", para o cliente completar. Nas travessas (sob encomenda), a mensagem é "Olá! Quero encomendar: &lt;doce&gt;".
3. No computador, o WhatsApp abre em nova aba e o site continua aberto.
4. O cliente envia a mensagem.
5. A confeitaria responde e combina quantidade, entrega e pagamento.

## Fluxos alternativos

- A1 – Botão geral (topo, destaque, rodapé ou flutuante): a conversa abre sem o nome do doce.
- A2 – Celular: o link costuma abrir o aplicativo (depende do aparelho; a conferir num celular de verdade).

## Fluxos de exceção

- E1 – Cliente sem WhatsApp: a página do wa.me oferece instalar ou usar o WhatsApp Web; o número também aparece escrito no rodapé.
- E2 – Navegador bloqueia nova aba: o cliente pode tocar de novo ou copiar o número do rodapé.

<div class="quebra"></div>

## Diagrama de fluxo do UC02

![Diagrama de fluxo do UC02](../../../diagramas/png/UC02_fluxo.png)

<p class="legenda">Fonte editável: docs/diagramas/fontes/UC02_fluxo.mmd</p>

## Informações complementares

| Item | Descrição |
|---|---|
| Telas | Página inicial; página do wa.me; conversa do WhatsApp |
| Frequência de uso | Alta |
| Observações | Pedido, pagamento e entrega acontecem fora do site (RN02). |
| Testes | `index.html: todos os links de WhatsApp vão para o número certo` |

## Histórico

| Evento | Data | Responsável | Observação |
|---|---|---|---|
| Solicitação inicial | 05/12/2026 | Doces da Jaci (Jaciane) | Início do projeto (logo e site) |
| Implementação (Revisão 01) | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão do site |
| Nova aba (Revisão 02) | 06/12/2026 | Kleber Franzotti das Neves | `target` e `rel` |
| Ficha registrada (Revisão 03) | 06/12/2026 | Kleber Franzotti das Neves | Documentação Volere |
| Publicação no ar (versão 1.1 da ficha) | 06/12/2026 | Kleber Franzotti das Neves | Site em docesdajaci.com.br |
| Mudança (versão 1.2 da ficha, Revisão 12) | 15/12/2026 | Kleber Franzotti das Neves | Mensagem própria das encomendas de Natal |
| Mudança (versão 1.3 da ficha, Revisão 15) | 22/12/2026 | Kleber Franzotti das Neves | Mensagem das encomendas de Natal retirada com a seção |
| Mudança (versão 1.4 da ficha, Revisão 18) | 27/12/2026 | Kleber Franzotti das Neves | Mensagem de consulta de preço nas travessas |
| Mudança (versão 1.5 da ficha, Revisão 19) | 27/12/2026 | Kleber Franzotti das Neves | Botão "Encomendar" nas travessas |
| Mudança (versão 1.6 da ficha, Revisão 20) | 27/12/2026 | Kleber Franzotti das Neves | Mensagem dos bolos com versões pergunta a versão |
| Solicitação de mudança | __/__/____ |  |  |

## Aprovação

| Solicitante (Doces da Jaci – proprietária) | Analista responsável |
|---|---|
| Nome: Jaciane ______________________ | Nome: Kleber Franzotti das Neves |
| Função: proprietária | Função: desenvolvedor responsável |
| Data: ____ / ____ / ______ | Data: ____ / ____ / ______ |
| Assinatura: ______________________ | Assinatura: ______________________ |
