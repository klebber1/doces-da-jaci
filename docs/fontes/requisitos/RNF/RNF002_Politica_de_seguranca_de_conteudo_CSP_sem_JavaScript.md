---
rotulo: RNF002
---
# Ficha de Especificação de Requisitos

<p class="subtitulo">(baseado no Template Volere)</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Identificação do requisito | RNF002 – Política de segurança de conteúdo (CSP) sem JavaScript |
| Tipo de requisito | Não funcional |
| Versão / Situação | 1.3 / Implementado e publicado em docesdajaci.com.br (28/12/2026) |
| Caso(s) de uso vinculado(s) | UC01, UC02 |
| Requisitos relacionados | RNF001, RNF011 |

**Descrição:** O site deverá enviar uma CSP que bloqueia tudo por padrão (`default-src 'none'`) e libera só o CSS, as imagens e as fontes do próprio site, aceita scripts só do próprio site e nunca código escrito dentro da página (`script-src 'self'`, usado apenas pelo contador de visitas, RNF009), permite envios só para a minha conta do contador (`connect-src https://docesdajaci.goatcounter.com`), formulários (`form-action 'none'`) e molduras (`frame-ancestors 'none'`), além de `nosniff`, `X-Frame-Options DENY`, `Referrer-Policy`, `Permissions-Policy` e `Cross-Origin-Opener-Policy`.

**Justificativa:** Mesmo que alguém consiga alterar um arquivo, o navegador não executa código estranho nem deixa o site ser embutido em página falsa. Desde a versão 1.4.0, o único script é o arquivo original do contador (SHA-384 conferido por teste), guardado no próprio site. O título da ficha ("sem JavaScript") fica como estava, para não mudar o nome do arquivo.

**Solicitante:** Doces da Jaci (Jaciane, proprietária).

**Prioridade:** ( X ) Alta   ( ) Média   ( ) Baixa

<small>Alta:  deve ter prioridade sobre as outras. Média: deve ser feita depois das de prioridade maior. Baixa: as últimas a serem feitas.</small>

**Material de apoio:** Base de conhecimento de um projeto anterior meu (cabeçalhos, testes, fontes locais).

## Critérios de aceitação (Fit Criterion)

| # | Critério | Como verificar |
|---|---|---|
| 1 | Só o script do contador, na página inicial, sem código dentro de `<script>` e sem atributos de evento no HTML. | Teste `só o script do contador`; teste `contador: script original`. |
| 2 | Sem estilo dentro do HTML. | Teste `sem <style> nem style="..."`. |
| 3 | Nenhum bloqueio da CSP no console. | Chromium no servidor local (feito em 06/12/2026 e de novo em 07/12/2026, com `default-src 'none'`). |
| 4 | CSP aprovada por ferramenta externa. | MDN HTTP Observatory em docesdajaci.com.br: CSP da versão 1.1 (`default-src 'self'`) aprovada em 07/12/2026; com `default-src 'none'` no ar desde 14/12/2026, falta rodar o Observatory de novo. |

## Regras de negócio e restrições

- Mudanças neste requisito passam pelos testes antes de publicar.

## Rastreabilidade

| Elemento | Referência |
|---|---|
| Caso de uso | UC01, UC02 |
| Implementação | `render.yaml`, `src/*.html` |
| Testes automatizados | testes de CSP e JavaScript |
| Documentos | `docs/seguranca.md` |

## Histórico

| Evento | Data | Responsável | Observação |
|---|---|---|---|
| Solicitação inicial | 05/12/2026 | Doces da Jaci (Jaciane) | Início do projeto (logo e site) |
| Implementação (Revisão 01) | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão do site |
| Ficha registrada (Revisão 03) | 06/12/2026 | Kleber Franzotti das Neves | Documentação Volere |
| Publicação no ar (versão 1.1 da ficha) | 06/12/2026 | Kleber Franzotti das Neves | Site em docesdajaci.com.br |
| Mudança (versão 1.2 da ficha, Revisão 06) | 07/12/2026 | Kleber Franzotti das Neves | `default-src 'none'`, por recomendação do MDN HTTP Observatory |
| Publicação no ar (versão 1.2 da ficha, Revisão 10) | 14/12/2026 | Kleber Franzotti das Neves | Revisões 06 a 08 publicadas junto com a versão 1.2.1 do site |
| Revisão 22 (versão 1.3.0 do site) | 28/12/2026 | Kleber Franzotti das Neves | Imagens data: deixam de ser liberadas na CSP (img-src só self) |
| Mudança (Revisão 24, versão 1.4.0 do site) | 28/12/2026 | Kleber Franzotti das Neves | `script-src 'self'` e `connect-src` só para a conta do contador (GoatCounter)
| Solicitação de mudança | __/__/____ |  |  |

## Aprovação

| Solicitante (Doces da Jaci – proprietária) | Analista responsável |
|---|---|
| Nome: Jaciane ______________________ | Nome: Kleber Franzotti das Neves |
| Função: proprietária | Função: desenvolvedor responsável |
| Data: ____ / ____ / ______ | Data: ____ / ____ / ______ |
| Assinatura: ______________________ | Assinatura: ______________________ |
