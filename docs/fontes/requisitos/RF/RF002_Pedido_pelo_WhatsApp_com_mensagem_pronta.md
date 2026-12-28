---
rotulo: RF002
---
# Ficha de Especificação de Requisitos

<p class="subtitulo">(baseado no Template Volere)</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Identificação do requisito | RF002 – Pedido pelo WhatsApp com mensagem pronta |
| Tipo de requisito | Funcional |
| Versão / Situação | 1.6 / Implementado (Revisão 20, 27/12/2026) |
| Caso(s) de uso vinculado(s) | UC02 – Pedir pelo WhatsApp |
| Requisitos relacionados | RF001, RF003, RN02, RNF001 |

**Descrição:** Cada cartão de doce deverá ter o botão "Pedir pelo WhatsApp", que abre uma conversa com o número (19) 99945-7219 já com a mensagem "Olá! Quero pedir: &lt;nome do doce&gt;". Nos bolos que têm versões (desde a Revisão 20), a mensagem já termina com a pergunta: "Olá! Quero pedir: Bolo de fubá. Versão: ", "Olá! Quero pedir: Bolo de cenoura. Versão: " e "Olá! Quero pedir: Bolo de laranja. Com ou sem calda? ". Nas travessas, feitas sob encomenda, o botão se chama "Encomendar" e a mensagem é "Olá! Quero encomendar: &lt;nome do doce&gt;". O site também deverá ter botões gerais de contato (topo, destaque, rodapé e botão flutuante). Todos os links deverão abrir em nova aba (`target="_blank"`) com `rel="noopener noreferrer"`, para o cliente não sair do site no computador.

**Justificativa:** Todo pedido da confeitaria é fechado no WhatsApp. A mensagem pronta poupa digitação e já diz qual doce o cliente quer. A nova aba foi pedida por mim em 06/12/2026 (Revisão 02), depois de testar no computador.

**Solicitante:** Doces da Jaci (Jaciane, proprietária).

**Prioridade:** ( X ) Alta   ( ) Média   ( ) Baixa

<small>Alta:  deve ter prioridade sobre as outras. Média: deve ser feita depois das de prioridade maior. Baixa: as últimas a serem feitas.</small>

**Material de apoio:** Formato de link `https://wa.me/<número>?text=<mensagem codificada>`.

## Critérios de aceitação (Fit Criterion)

| # | Critério | Como verificar |
|---|---|---|
| 1 | Há pelo menos 9 links de WhatsApp (5 de produtos e 4 gerais), todos para 5519999457219. | Teste `index.html: todos os links de WhatsApp vão para o número certo`. |
| 2 | Cada link de produto leva a mensagem com o nome do doce, codificada (sem espaços). | Teste automático; clicar em cada botão. |
| 3 | Todos os links têm `target="_blank"` e `rel="noopener noreferrer"`. | Teste `index.html: todos os links de WhatsApp vão para o número certo`. |
| 4 | No computador, o WhatsApp abre em nova aba e o site continua aberto. | Conferência manual no navegador. |

## Regras de negócio e restrições

- O site não fecha pedido nem recebe pagamento (RN02).
- No celular, o link costuma abrir o aplicativo do WhatsApp, mas isso depende do aparelho e do navegador: eu não consegui confirmar na documentação oficial e confiro num celular de verdade após publicar.

## Rastreabilidade

| Elemento | Referência |
|---|---|
| Caso de uso | UC02 – Pedir pelo WhatsApp |
| Implementação | `src/dados/cardapio.json` (campo `mensagem`) e `scripts/construir.js` (monta os links `wa.me`); `src/index.html` (botões gerais) |
| Testes automatizados | `index.html: todos os links de WhatsApp vão para o número certo` |
| Documentos | `docs/seguranca.md` (seção 5), diagrama 05 |

## Histórico

| Evento | Data | Responsável | Observação |
|---|---|---|---|
| Solicitação inicial | 05/12/2026 | Doces da Jaci (Jaciane) | Início do projeto (logo e site) |
| Implementação (Revisão 01) | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão do site |
| Nova aba (Revisão 02) | 06/12/2026 | Kleber Franzotti das Neves | `target` e `rel` em todos os links |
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
