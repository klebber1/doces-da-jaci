---
rotulo: DOC-48
---
# Plano de Monitoramento e Alertas

<p class="subtitulo">Como eu sei que o site está funcionando</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Documento | DOC-48 – Plano de Monitoramento e Alertas |
| Versão / Situação | 1.5 / Em vigor (aprovado por Kleber Franzotti das Neves em 22/12/2026) |
| Data de elaboração | 06/12/2026 |
| Proprietária | Doces da Jaci – Jaciane (a empresa ainda não tem CNPJ) |
| Elaboração | Kleber Franzotti das Neves |
| Classificação | Interno |

> **Como ler.** Eu marquei como **Situação atual** o que já existe e conferi, e como **Proposta** o que eu planejei e ainda vou pôr em prática. **[A DEFINIR]** depende de decisão da confeitaria e **[A CONFIRMAR]** é uma informação que eu ainda não verifiquei.

## 1. Objetivo

Eu escrevi este plano para perceber problemas antes dos clientes. Como o site é estático, sem servidor próprio nem banco, o que pode dar errado é pouco: o site sair do ar, o domínio ou o certificado vencer, uma publicação falhar ou uma informação ficar desatualizada.

## 2. O que eu acompanho

| Item | Como | Frequência | Situação |
|---|---|---|---|
| Publicações | Aba *Events* do serviço no Render | A cada push | Situação atual |
| Falha de publicação | Aviso do Render por e-mail | Automático | Situação atual (ligado) |
| Site no ar | Abrir docesdajaci.com.br no celular | Semanal | Proposta |
| Site no ar (automático) | Serviço gratuito de monitoramento de disponibilidade que avisa por e-mail se o site não responder | A cada poucos minutos | Proposta [A DEFINIR: qual serviço] |
| Certificado HTTPS | Cadeado no navegador; o Render renova sozinho | Mensal | Proposta |
| Domínio | Data de vencimento na Hostinger (por volta de dezembro de 2027) | Anual | Situação atual |
| Cabeçalhos de segurança | MDN HTTP Observatory (developer.mozilla.org/observatory) em docesdajaci.com.br | A cada mudança no `render.yaml` | Situação atual (rodado em 07/12/2026: todos os itens aprovados) |
| Certificado e HTTPS | Qualys SSL Labs (ssllabs.com/ssltest) | A cada 6 meses | Proposta |
| Conteúdo | Preços, produtos e prazos conferidos com a confeitaria | A cada mudança de cardápio e a cada 6 meses | Proposta |
| Datas | Prazo de produto sazonal (nenhum no ar desde 22/12/2026) | Na data | Situação atual (checklist) |

## 3. Alertas e respostas

| Alerta | Gravidade | Primeira ação |
|---|---|---|
| Site não responde | Alta | Ver DOC-47, cenário "site fora do ar" |
| Publicação falhou | Baixa | O site antigo continua no ar; eu leio o log do Render e corrijo o teste ou o arquivo |
| Domínio perto de vencer | Alta | Renovar na Hostinger |
| Cabeçalho de segurança sumiu | Média | Conferir o `render.yaml`; os testes deveriam ter barrado |
| Preço desatualizado | Média | Corrigir (UC03 e UC04) |

## 4. O que eu não monitoro, e por quê

O site não tem estatísticas de visitas, porque isso exigiria um serviço de terceiros e quebraria a regra de não rastrear visitantes (RNF003, RN04). Se a confeitaria quiser números de visitas, a decisão vem junto com a revisão da privacidade [A DEFINIR].

## Histórico de revisões

| Versão | Data | Responsável | Descrição |
|---|---|---|---|
| 1.0 | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão (Revisão 04 do projeto) |
| 1.1 | 06/12/2026 | Kleber Franzotti das Neves | Preenchi os itens confirmados: titular da Hostinger, verificação em duas etapas, renovação do domínio e aviso de falha do Render |
| 1.2 | 07/12/2026 | Kleber Franzotti das Neves | Passei a usar o MDN HTTP Observatory para os cabeçalhos (primeira verificação aprovada) e incluí o Qualys SSL Labs como proposta (Revisão 06) |
| 1.3 | 07/12/2026 | Kleber Franzotti das Neves | Documento aprovado e em vigor (Revisão 08); as propostas continuam marcadas como Proposta até serem implantadas |
| 1.4 | 15/12/2026 | Kleber Franzotti das Neves | Prazo de 20/12/2026 passou a valer para as encomendas de Natal (Revisão 12) |
| 1.5 | 22/12/2026 | Kleber Franzotti das Neves | Encomendas de Natal retiradas; sem prazo a vigiar (Revisão 15) |
