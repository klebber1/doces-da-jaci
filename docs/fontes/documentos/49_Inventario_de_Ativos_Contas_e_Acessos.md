---
rotulo: DOC-49
---
# Inventário de Ativos, Contas e Acessos

<p class="subtitulo">Sem senhas, tokens ou chaves</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Documento | DOC-49 – Inventário de Ativos, Contas e Acessos |
| Versão / Situação | 1.3 / Em vigor (aprovado por Kleber Franzotti das Neves em 28/12/2026) |
| Data de elaboração | 06/12/2026 |
| Proprietária | Doces da Jaci – Jaciane (a empresa ainda não tem CNPJ) |
| Elaboração | Kleber Franzotti das Neves |
| Classificação | Confidencial |

> **Como ler.** Eu marquei como **Situação atual** o que já existe e conferi, e como **Proposta** o que eu planejei e ainda vou pôr em prática. **[A DEFINIR]** depende de decisão da confeitaria e **[A CONFIRMAR]** é uma informação que eu ainda não verifiquei.

> Este inventário **não tem senhas, tokens nem chaves**. Eu registro só o nome de cada ativo, quem é o titular e onde ele é administrado.

## 1. Objetivo

Manter a lista do que existe, de quem é e quem tem acesso, para que ninguém perca o controle do site se uma pessoa ficar indisponível.

## 2. Ativos e serviços

| ID | Ativo | Finalidade | Titular | Dados pessoais | Criticidade |
|---|---|---|---|---|---|
| A01 | Repositório GitHub `klebber1/doces-da-jaci` | Código e documentação | Kleber (conta `klebber1`) | Não | Alta |
| A02 | Serviço `doces-da-jaci` no Render | Hospedagem do site | Kleber (conta que eu usei para publicar) | Não | Alta |
| A03 | Domínio docesdajaci.com.br | Endereço oficial | Kleber (conta da Hostinger); vencimento por volta de dezembro de 2027 | Dados do titular no registro do domínio | Alta |
| A04 | Zona DNS na Hostinger | Liga o domínio ao Render | Mesmo titular do A03 | Não | Alta |
| A05 | WhatsApp (19) 99945-7219 | Recebe os pedidos | Confeitaria [A CONFIRMAR: se é WhatsApp Business] | Conversas com clientes (fora do site) | Alta |
| A06 | Logos e fotos originais | Identidade visual e vitrine | Doces da Jaci | Não | Média |
| A07 | Conta `docesdajaci` no GoatCounter (https://docesdajaci.goatcounter.com), criada em 28/12/2026 | Contador de visitas e de cliques no WhatsApp | Kleber (criou a conta) | Só números agregados; o IP fica só na memória do GoatCounter por até 8 horas | Baixa |

## 3. Contas e acessos

| Conta | Quem acessa | Verificação em duas etapas | Revisão |
|---|---|---|---|
| GitHub | Kleber | Sim | Anual |
| Render | Kleber | Sim | Anual |
| Hostinger | Kleber | Sim | Anual |
| WhatsApp | Confeitaria | Confirmação em duas etapas do WhatsApp [A CONFIRMAR] | Anual |
| GoatCounter | Kleber | [A CONFIRMAR] | Anual |

## 4. Regras

1. Toda conta tem verificação em duas etapas ligada (já está ligada no GitHub, no Render e na Hostinger).
2. Senhas ficam num gerenciador de senhas, nunca em arquivos do projeto, no repositório ou em mensagens.
3. Quando alguém deixar de cuidar do site, eu tiro o acesso dessa pessoa no mesmo dia e troco as senhas que ela conhecia.
4. O e-mail de recuperação de cada conta é um que a confeitaria ou eu controlamos [A CONFIRMAR].
5. Este projeto não tem variáveis de ambiente nem segredos. Se um dia tiver, eu registro aqui **só o nome** da variável e onde ela fica (painel do Render).

## 5. Revisão

Eu reviso este inventário uma vez por ano e sempre que um serviço entrar ou sair.

## Histórico de revisões

| Versão | Data | Responsável | Descrição |
|---|---|---|---|
| 1.0 | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão (Revisão 04 do projeto) |
| 1.1 | 06/12/2026 | Kleber Franzotti das Neves | Preenchi os itens confirmados: titular da Hostinger, verificação em duas etapas, renovação do domínio e aviso de falha do Render |
| 1.2 | 07/12/2026 | Kleber Franzotti das Neves | Documento aprovado e em vigor (Revisão 08); as propostas continuam marcadas como Proposta até serem implantadas |
| 1.3 | 28/12/2026 | Kleber Franzotti das Neves | Conta do GoatCounter incluída (A07), Revisão 24 |
