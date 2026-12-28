---
rotulo: DOC-47
---
# Plano de Continuidade e Contingência

<p class="subtitulo">O que fazer se o site ou o WhatsApp pararem</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Documento | DOC-47 – Plano de Continuidade e Contingência |
| Versão / Situação | 1.4 / Em vigor (aprovado por Kleber Franzotti das Neves em 28/12/2026) |
| Data de elaboração | 06/12/2026 |
| Proprietária | Doces da Jaci – Jaciane (a empresa ainda não tem CNPJ) |
| Elaboração | Kleber Franzotti das Neves |
| Classificação | Interno |

> **Como ler.** Eu marquei como **Situação atual** o que já existe e conferi, e como **Proposta** o que eu planejei e ainda vou pôr em prática. **[A DEFINIR]** depende de decisão da confeitaria e **[A CONFIRMAR]** é uma informação que eu ainda não verifiquei.

## 1. Objetivo

Eu escrevi este plano para que a confeitaria continue recebendo pedidos mesmo se o site sair do ar. O site é só uma vitrine: **o negócio depende do WhatsApp (19) 99945-7219**, não do site. Por isso a continuidade é simples: avisar os clientes e mandar os pedidos direto para o WhatsApp.

## 2. Dependências

| Dependência | Para que serve | Se parar |
|---|---|---|
| Render (site estático) | Publica o site | O site não abre; os pedidos continuam pelo WhatsApp |
| GitHub | Guarda o código e dispara a publicação | O site continua no ar; só não consigo publicar mudanças |
| Hostinger (domínio e DNS) | Faz docesdajaci.com.br apontar para o Render | O endereço não abre; o endereço `doces-da-jaci.onrender.com` continua funcionando |
| WhatsApp | Recebe todos os pedidos | Os botões do site não funcionam [A DEFINIR: canal alternativo, por exemplo telefone ou outro número] |

## 3. Cenários e respostas

| Cenário | Como percebo | O que eu faço |
|---|---|---|
| Site fora do ar | Eu ou um cliente não consegue abrir | Confiro o status do Render (status.render.com). A confeitaria avisa nos status do WhatsApp que os pedidos seguem pelo número. |
| Domínio fora do ar | O `.com.br` não abre, mas o `.onrender.com` abre | Confiro na Hostinger se o domínio venceu ou se os registros DNS mudaram (DOC-46, DOC-49). Enquanto isso, divulgo o endereço `.onrender.com`. |
| Deploy com erro | O Render mostra falha na aba *Events* | Nada sai do ar: com teste falhando, o Render não publica. Eu corrijo e publico de novo. |
| Preço ou produto errado no ar | Aviso da confeitaria ou de cliente | Corrijo no `src/dados/cardapio.json` (UC03) e publico (UC04). Até lá, a confeitaria confirma o preço certo na conversa. |
| Produto sazonal vencido | Data da RN03 (nenhum produto sazonal no ar desde 22/12/2026) | Retiro o produto do site (guia de manutenção). |
| Render encerra o plano gratuito ou muda as regras | Aviso por e-mail do Render | Avalio outro serviço de site estático. O site não depende de nada do Render além dos cabeçalhos do `render.yaml` [A DEFINIR quando acontecer]. |

## 4. Contatos

| Papel | Pessoa |
|---|---|
| Responsável pelo site | Kleber Franzotti das Neves |
| Responsável pela confeitaria | Jaciane |
| Suporte do Render e da Hostinger | Pelos painéis de cada serviço |

Eu não coloquei aqui telefones pessoais nem e-mails: eles ficam na agenda de cada um.

## Histórico de revisões

| Versão | Data | Responsável | Descrição |
|---|---|---|---|
| 1.0 | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão (Revisão 04 do projeto) |
| 1.1 | 07/12/2026 | Kleber Franzotti das Neves | Documento aprovado e em vigor (Revisão 08); as propostas continuam marcadas como Proposta até serem implantadas |
| 1.2 | 15/12/2026 | Kleber Franzotti das Neves | Prazo de 20/12/2026 passou a valer para as encomendas de Natal (Revisão 12) |
| 1.3 | 22/12/2026 | Kleber Franzotti das Neves | Encomendas de Natal retiradas depois do prazo (Revisão 15) |
| 1.4 | 28/12/2026 | Kleber Franzotti das Neves | Correção de preço e produto passa a ser feita no `cardapio.json` (Revisão 22) |
