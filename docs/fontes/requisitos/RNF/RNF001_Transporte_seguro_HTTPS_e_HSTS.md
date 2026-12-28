---
rotulo: RNF001
---
# Ficha de Especificação de Requisitos

<p class="subtitulo">(baseado no Template Volere)</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Identificação do requisito | RNF001 – Transporte seguro: HTTPS e HSTS |
| Tipo de requisito | Não funcional |
| Versão / Situação | 1.2 / Implementado e publicado em docesdajaci.com.br (06/12/2026); conferido no ar em 07/12/2026 |
| Caso(s) de uso vinculado(s) | UC01, UC02 |
| Requisitos relacionados | RNF002 |

**Descrição:** O site deverá ser servido só por HTTPS e enviar o cabeçalho `Strict-Transport-Security: max-age=31536000` (1 ano, sem `includeSubDomains`).

**Justificativa:** Garante que ninguém no caminho altere a página ou os links do WhatsApp.

**Solicitante:** Doces da Jaci (Jaciane, proprietária).

**Prioridade:** ( X ) Alta   ( ) Média   ( ) Baixa

<small>Alta:  deve ter prioridade sobre as outras. Média: deve ser feita depois das de prioridade maior. Baixa: as últimas a serem feitas.</small>

**Material de apoio:** Base de conhecimento de um projeto anterior meu (cabeçalhos, testes, fontes locais).

## Critérios de aceitação (Fit Criterion)

| # | Critério | Como verificar |
|---|---|---|
| 1 | O cabeçalho HSTS está no `render.yaml`. | Teste `render.yaml: cabeçalhos de segurança presentes`. |
| 2 | `http://` redireciona para `https://` no mesmo endereço. | MDN HTTP Observatory em 07/12/2026: aprovado ("Initial redirection is to HTTPS on same host"). |
| 3 | O site no ar envia o HSTS com pelo menos 6 meses. | MDN HTTP Observatory em 07/12/2026: aprovado. |
| 4 | Certificado válido e configuração de HTTPS forte. | Qualys SSL Labs em docesdajaci.com.br (ainda não rodei). |

## Regras de negócio e restrições

- Mudanças neste requisito passam pelos testes antes de publicar.

## Rastreabilidade

| Elemento | Referência |
|---|---|
| Caso de uso | UC01, UC02 |
| Implementação | `render.yaml` |
| Testes automatizados | `render.yaml: cabeçalhos de segurança presentes` |
| Documentos | `docs/seguranca.md` |

## Histórico

| Evento | Data | Responsável | Observação |
|---|---|---|---|
| Solicitação inicial | 05/12/2026 | Doces da Jaci (Jaciane) | Início do projeto (logo e site) |
| Implementação (Revisão 01) | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão do site |
| Ficha registrada (Revisão 03) | 06/12/2026 | Kleber Franzotti das Neves | Documentação Volere |
| Publicação no ar (versão 1.1 da ficha) | 06/12/2026 | Kleber Franzotti das Neves | Site em docesdajaci.com.br |
| Verificação no ar (versão 1.2 da ficha, Revisão 06) | 07/12/2026 | Kleber Franzotti das Neves | MDN HTTP Observatory confirmou o redirecionamento para HTTPS e o HSTS |
| Publicação no ar (versão 1.2 da ficha, Revisão 10) | 14/12/2026 | Kleber Franzotti das Neves | Revisões 06 a 08 publicadas junto com a versão 1.2.1 do site |
| Solicitação de mudança | __/__/____ |  |  |

## Aprovação

| Solicitante (Doces da Jaci – proprietária) | Analista responsável |
|---|---|
| Nome: Jaciane ______________________ | Nome: Kleber Franzotti das Neves |
| Função: proprietária | Função: desenvolvedor responsável |
| Data: ____ / ____ / ______ | Data: ____ / ____ / ______ |
| Assinatura: ______________________ | Assinatura: ______________________ |
