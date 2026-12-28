---
rotulo: RNF004
---
# Ficha de Especificação de Requisitos

<p class="subtitulo">(baseado no Template Volere)</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Identificação do requisito | RNF004 – Desempenho: imagens leves e cache |
| Tipo de requisito | Não funcional |
| Versão / Situação | 1.1 / Implementado e publicado em docesdajaci.com.br (06/12/2026) |
| Caso(s) de uso vinculado(s) | UC01, UC02 |
| Requisitos relacionados | — |

**Descrição:** As fotos deverão estar em `.webp` com até 900 px no lado maior; fotos dos cartões carregam só quando a pessoa chega perto (`loading="lazy"`). Cache: página e CSS `no-cache` (o navegador confere a cada visita se há versão nova); imagens 7 dias; fontes 1 ano (`immutable`). Hoje a pasta `img/` soma cerca de 790 KB e `fontes/` cerca de 160 KB.

**Justificativa:** Muitos clientes vão abrir pelo celular, às vezes com internet fraca.

**Solicitante:** Doces da Jaci (Jaciane, proprietária).

**Prioridade:** ( ) Alta   ( X ) Média   ( ) Baixa

<small>Alta:  deve ter prioridade sobre as outras. Média: deve ser feita depois das de prioridade maior. Baixa: as últimas a serem feitas.</small>

**Material de apoio:** Base de conhecimento de um projeto anterior meu (cabeçalhos, testes, fontes locais).

## Critérios de aceitação (Fit Criterion)

| # | Critério | Como verificar |
|---|---|---|
| 1 | Toda imagem tem largura e altura (a página não "pula"). | Teste `toda imagem tem alt, largura e altura`. |
| 2 | Regras de cache no `render.yaml`. | Leitura do `render.yaml`; a conferir na resposta do Render. |

## Regras de negócio e restrições

- Mudanças neste requisito passam pelos testes antes de publicar.

## Rastreabilidade

| Elemento | Referência |
|---|---|
| Caso de uso | UC01, UC02 |
| Implementação | `src/img/`, `render.yaml` |
| Testes automatizados | `toda imagem tem alt, largura e altura` |
| Documentos | `docs/guia-de-manutencao.md` |

## Histórico

| Evento | Data | Responsável | Observação |
|---|---|---|---|
| Solicitação inicial | 05/12/2026 | Doces da Jaci (Jaciane) | Início do projeto (logo e site) |
| Implementação (Revisão 01) | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão do site |
| Ficha registrada (Revisão 03) | 06/12/2026 | Kleber Franzotti das Neves | Documentação Volere |
| Publicação no ar (versão 1.1 da ficha) | 06/12/2026 | Kleber Franzotti das Neves | Site em docesdajaci.com.br; CSS passou a `no-cache` (Revisão 05) |
| Revisão 22 (versão 1.3.0 do site) | 28/12/2026 | Kleber Franzotti das Neves | Site publicado sem comentários; favicon.ico; redirecionamento das imagens antigas |
| Solicitação de mudança | __/__/____ |  |  |

## Aprovação

| Solicitante (Doces da Jaci – proprietária) | Analista responsável |
|---|---|
| Nome: Jaciane ______________________ | Nome: Kleber Franzotti das Neves |
| Função: proprietária | Função: desenvolvedor responsável |
| Data: ____ / ____ / ______ | Data: ____ / ____ / ______ |
| Assinatura: ______________________ | Assinatura: ______________________ |
