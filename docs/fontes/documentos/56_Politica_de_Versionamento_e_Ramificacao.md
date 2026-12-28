---
rotulo: DOC-56
---
# Política de Versionamento e Ramificação

<p class="subtitulo">Git, GitHub e publicação no Render</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Documento | DOC-56 – Política de Versionamento e Ramificação |
| Versão / Situação | 1.2 / Em vigor (aprovado por Kleber Franzotti das Neves em 28/12/2026) |
| Data de elaboração | 06/12/2026 |
| Proprietária | Doces da Jaci – Jaciane (a empresa ainda não tem CNPJ) |
| Elaboração | Kleber Franzotti das Neves |
| Classificação | Interno |

> **Como ler.** **Prática atual** é o que o projeto já faz. **Proposta** é o que eu planejei e ainda vou pôr em prática. **[A DEFINIR]** depende de decisão.

## 1. Objetivo

Eu defino aqui como cada versão do site é numerada, registrada e publicada, para que eu sempre saiba o que está no ar e consiga voltar atrás.

## 2. Prática atual

| Aspecto | Prática atual (06/12/2026) |
|---|---|
| Repositório | GitHub `klebber1/doces-da-jaci`, ramo único `main` |
| Quem faz commit e push | Só eu, pelo VS Code |
| Publicação | Render com `autoDeploy: true`: cada push na `main` vai ao ar se os testes passarem |
| Proteção | O build constrói o site e roda os testes de `tests/unidade/`; com falha, nada é publicado |
| Versão | Campo `version` do `package.json` e tabela "Histórico de versões" do README |
| Revisões | Cada entrega tem número (Revisão 01, 02...) e pasta datada em `entregas/` |

## 3. Versionamento (SemVer)

Eu uso o Versionamento Semântico `MAJOR.MINOR.PATCH`:

| Parte | Quando aumenta | Exemplos neste projeto |
|---|---|---|
| MAJOR | Mudança grande de rumo | Virar loja com carrinho; trocar de tecnologia |
| MINOR | Recurso ou conteúdo novo | Novo produto; nova seção; documentação nova |
| PATCH | Correção | Preço errado; logo ilegível; link quebrado |

Histórico até aqui: 1.0.0 (Revisão 01), 1.0.1 (Revisão 02, WhatsApp em nova aba), 1.0.2 (Revisão 03, logo legível), 1.1.0 (Revisão 04, documentação Volere e código comentado).

## 4. Ramos

| Ramo | Uso |
|---|---|
| `main` | Sempre igual ao que está no ar |
| Ramos de trabalho (proposta, opcional) | Para mudanças grandes: `revNN-assunto`. Eu junto na `main` só depois dos testes e da conferência no navegador |

Para mudanças pequenas (preço, texto), eu trabalho direto na `main`, porque o build com testes já protege o site.

## 5. Mensagens de commit

Formato: `Rev. NN: o que mudou, em português` (exemplo: `Rev. 03: logo do topo legível no computador`). Uma mudança por commit sempre que possível.

## 6. Marcos (tags) — proposta

A cada revisão publicada, crio uma tag `vMAJOR.MINOR.PATCH` (exemplo `v1.0.2`) no VS Code ou pelo GitHub, para encontrar a versão exata depois.

## 7. Voltar atrás

Se uma versão no ar tiver problema, eu faço *Revert* do commit no VS Code e push. O Render publica de novo a versão anterior. Detalhes no DOC-46.

## Histórico de revisões

| Versão | Data | Responsável | Descrição |
|---|---|---|---|
| 1.0 | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão (Revisão 04 do projeto) |
| 1.1 | 07/12/2026 | Kleber Franzotti das Neves | Documento aprovado e em vigor (Revisão 08); as propostas continuam marcadas como Proposta até serem implantadas |
| 1.2 | 28/12/2026 | Kleber Franzotti das Neves | Build com construção do site antes dos testes (Revisão 22) |
