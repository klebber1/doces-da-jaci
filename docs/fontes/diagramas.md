---
rotulo: DIAGRAMAS
---
# Diagramas do site

<p class="subtitulo">Doces da Jaci – Revisão 04</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Documento | Diagramas 01, 03, 05, 11, 13, 14, 15 e 16 |
| Versão / Situação | 1.4 / Em vigor (aprovado por Kleber Franzotti das Neves em 28/12/2026). Na 1.4, o diagrama 13 mostra `script-src 'self'` e o contador. Na versão 1.1 o diagrama 13 passou a mostrar `default-src 'none'`; na 1.3, os diagramas 03, 11, 14, 16 e os fluxos do UC03 e do UC04 passaram a mostrar a construção (src/ para dist/) |
| Data de elaboração | 06/12/2026 |
| Elaboração | Kleber Franzotti das Neves |

Eu desenhei os diagramas em Mermaid. As fontes editáveis ficam em `docs/diagramas/fontes/` e as imagens em `docs/diagramas/svg/` e `docs/diagramas/png/` (os PNG são gerados e ficam fora do Git). A numeração segue a do modelo que eu reaproveitei de um projeto anterior; os números que faltam (MER, estados, webhook e outros) não se aplicam a um site estático sem banco de dados.

| Nº | Diagrama | Arquivo |
|---|---|---|
| 01 | Casos de uso | `01_casos_de_uso` |
| 03 | Componentes | `03_componentes` |
| 05 | Sequência do pedido | `05_sequencia_do_pedido` |
| 11 | Implantação | `11_implantacao` |
| 13 | Camadas de segurança | `13_camadas_de_seguranca` |
| 14 | Pipeline de publicação | `14_pipeline_de_publicacao` |
| 15 | Mapa do site | `15_mapa_do_site` |
| 16 | Estrutura de pastas | `16_estrutura_de_pastas` |

<div class="paisagem">

## Diagrama 01 – Casos de uso

Quem usa o site e para quê: o cliente consulta e pede; eu atualizo e publico.

![Diagrama 01 – Casos de uso](../diagramas/png/01_casos_de_uso.png)

<p class="legenda">Fonte editável: docs/diagramas/fontes/01_casos_de_uso.mmd</p>

</div>

<div class="paisagem">

## Diagrama 03 – Componentes

Código-fonte, construção, arquivos publicados, testes e serviços externos (desde a versão 1.3.0).

![Diagrama 03 – Componentes](../diagramas/png/03_componentes.png)

<p class="legenda">Fonte editável: docs/diagramas/fontes/03_componentes.mmd</p>

</div>

<div class="paisagem">

## Diagrama 05 – Sequência do pedido

Do clique no site até a conversa no WhatsApp. O site não guarda nada.

![Diagrama 05 – Sequência do pedido](../diagramas/png/05_sequencia_do_pedido.png)

<p class="legenda">Fonte editável: docs/diagramas/fontes/05_sequencia_do_pedido.mmd</p>

</div>

<div class="paisagem">

## Diagrama 11 – Implantação

Onde cada parte fica: meu computador, GitHub, Render e o domínio na Hostinger.

![Diagrama 11 – Implantação](../diagramas/png/11_implantacao.png)

<p class="legenda">Fonte editável: docs/diagramas/fontes/11_implantacao.mmd</p>

</div>

<div class="paisagem">

## Diagrama 13 – Camadas de segurança

Transporte, cabeçalhos, conteúdo, dados e publicação.

![Diagrama 13 – Camadas de segurança](../diagramas/png/13_camadas_de_seguranca.png)

<p class="legenda">Fonte editável: docs/diagramas/fontes/13_camadas_de_seguranca.mmd</p>

</div>

<div class="paisagem">

## Diagrama 14 – Pipeline de publicação

Da edição no VS Code ao site no ar, com os testes como barreira.

![Diagrama 14 – Pipeline de publicação](../diagramas/png/14_pipeline_de_publicacao.png)

<p class="legenda">Fonte editável: docs/diagramas/fontes/14_pipeline_de_publicacao.mmd</p>

</div>

<div class="paisagem">

## Diagrama 15 – Mapa do site

Seções da página única e a página 404.

![Diagrama 15 – Mapa do site](../diagramas/png/15_mapa_do_site.png)

<p class="legenda">Fonte editável: docs/diagramas/fontes/15_mapa_do_site.mmd</p>

</div>

<div class="paisagem">

## Diagrama 16 – Estrutura de pastas

Organização do repositório.

![Diagrama 16 – Estrutura de pastas](../diagramas/png/16_estrutura_de_pastas.png)

<p class="legenda">Fonte editável: docs/diagramas/fontes/16_estrutura_de_pastas.mmd</p>

</div>
