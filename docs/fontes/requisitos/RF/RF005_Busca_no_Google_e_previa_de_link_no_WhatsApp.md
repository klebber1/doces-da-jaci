---
rotulo: RF005
---
# Ficha de Especificação de Requisitos

<p class="subtitulo">(baseado no Template Volere)</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Identificação do requisito | RF005 – Busca no Google e prévia de link no WhatsApp |
| Tipo de requisito | Funcional |
| Versão / Situação | 1.2 / Implementado (imagem de compartilhamento com o logo novo, Revisão 21, 27/12/2026) |
| Caso(s) de uso vinculado(s) | UC01 – Consultar doces |
| Requisitos relacionados | RNF003 |

**Descrição:** O site deverá informar ao Google e às redes o que ele é: título, descrição, endereço canônico `https://docesdajaci.com.br/`, dados estruturados JSON-LD do tipo `Bakery` (nome, telefone, cidade), Open Graph com a imagem `og-v2.jpg` (1200 x 630, com o selo do logo novo "Bolos e Doces da Jaci" desde a Revisão 21) para a prévia do link no WhatsApp, `robots.txt` liberando o site e `sitemap.xml` com a página.

**Justificativa:** A confeitaria vai divulgar o link no WhatsApp e quer ser encontrada por quem procura doces em Mogi Mirim. A prévia com logo e título deixa o link mais confiável.

**Solicitante:** Doces da Jaci (Jaciane, proprietária).

**Prioridade:** ( ) Alta   ( X ) Média   ( ) Baixa

<small>Alta:  deve ter prioridade sobre as outras. Média: deve ser feita depois das de prioridade maior. Baixa: as últimas a serem feitas.</small>

**Material de apoio:** Documentação de dados estruturados do schema.org; protocolo Open Graph.

## Critérios de aceitação (Fit Criterion)

| # | Critério | Como verificar |
|---|---|---|
| 1 | Título, descrição (50+ caracteres), canonical, viewport e `og:image` presentes. | Teste `index.html: idioma, título, descrição, canonical e Open Graph`. |
| 2 | O JSON-LD é JSON válido, com nome "Doces da Jaci" e cidade Mogi Mirim. | Teste `index.html: dados estruturados (JSON-LD) são JSON válido`. |
| 3 | `robots.txt` e `sitemap.xml` apontam para o domínio. | Teste `robots.txt e sitemap.xml apontam para o domínio`. |
| 4 | A prévia do link no WhatsApp mostra logo e título. | Domínio ligado em 06/12/2026; falta eu compartilhar o link e conferir a prévia. |

## Regras de negócio e restrições

- O `<lastmod>` do sitemap é atualizado a cada mudança de cardápio.
- Sem CNPJ, e-mail e redes sociais no JSON-LD enquanto não existirem.

## Rastreabilidade

| Elemento | Referência |
|---|---|
| Caso de uso | UC01 – Consultar doces |
| Implementação | `public/index.html` (cabeçalho), `public/robots.txt`, `public/sitemap.xml`, `public/img/og-v2.jpg` |
| Testes automatizados | 3 testes citados acima |
| Documentos | `docs/checklists.md` (domínio) |

## Histórico

| Evento | Data | Responsável | Observação |
|---|---|---|---|
| Solicitação inicial | 05/12/2026 | Doces da Jaci (Jaciane) | Início do projeto (logo e site) |
| Implementação (Revisão 01) | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão do site |
| Ficha registrada (Revisão 03) | 06/12/2026 | Kleber Franzotti das Neves | Documentação Volere |
| Publicação no ar (versão 1.1 da ficha) | 06/12/2026 | Kleber Franzotti das Neves | Site em docesdajaci.com.br |
| Mudança (versão 1.2 da ficha, Revisão 21) | 27/12/2026 | Kleber Franzotti das Neves | Imagem de compartilhamento og-v2.jpg e logo do JSON-LD com o logo novo |
| Solicitação de mudança | __/__/____ |  |  |

## Aprovação

| Solicitante (Doces da Jaci – proprietária) | Analista responsável |
|---|---|
| Nome: Jaciane ______________________ | Nome: Kleber Franzotti das Neves |
| Função: proprietária | Função: desenvolvedor responsável |
| Data: ____ / ____ / ______ | Data: ____ / ____ / ______ |
| Assinatura: ______________________ | Assinatura: ______________________ |
