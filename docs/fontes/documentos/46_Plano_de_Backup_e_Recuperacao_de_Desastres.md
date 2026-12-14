---
rotulo: DOC-46
---
# Plano de Backup e Recuperação de Desastres

<p class="subtitulo">Código, imagens, configuração e domínio</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Documento | DOC-46 – Plano de Backup e Recuperação de Desastres |
| Versão / Situação | 1.2 / Em vigor (aprovado por Kleber Franzotti das Neves em 07/12/2026) |
| Data de elaboração | 06/12/2026 |
| Proprietária | Doces da Jaci – Jaciane (a empresa ainda não tem CNPJ) |
| Elaboração | Kleber Franzotti das Neves |
| Classificação | Interno |

> **Como ler.** Eu marquei como **Situação atual** o que já existe e conferi, e como **Proposta** o que eu planejei e ainda vou pôr em prática. **[A DEFINIR]** depende de decisão da confeitaria e **[A CONFIRMAR]** é uma informação que eu ainda não verifiquei.

## 1. Objetivo e escopo

Eu escrevi este plano para que o site da Doces da Jaci possa ser colocado no ar de novo depois de qualquer perda: arquivo apagado, conta invadida, erro de publicação ou problema no Render. O site é estático e **não tem banco de dados nem dados de clientes**, então tudo o que precisa ser protegido é o próprio projeto (código, fotos, configuração e documentação) e o acesso às contas.

## 2. Metas de recuperação (proposta)

| Indicador | Meta proposta | Significado |
|---|---|---|
| RPO (perda máxima) | Zero de código publicado | Tudo o que está no ar veio de um commit no GitHub; nada se perde se o repositório existir |
| RTO (tempo para voltar) | 4 horas | Tempo para recriar o site no Render a partir do repositório |
| Retenção | Histórico completo do Git e todas as entregas | Não há dado pessoal, então não há prazo de descarte |

Metas sujeitas à aprovação da confeitaria [A DEFINIR].

## 3. O que eu protejo e como

| Ativo | Onde está | Estratégia | Situação |
|---|---|---|---|
| Código, fotos, fontes e documentação | Repositório `klebber1/doces-da-jaci` no GitHub | Histórico completo do Git; cada versão publicada é um commit | Situação atual |
| Cópia local | Meu computador (pasta do projeto no VS Code) | Segunda cópia completa | Situação atual |
| Pacotes de entrega | Pasta `entregas/` dos arquivos do projeto (zip completo de cada revisão) | Terceira cópia, por revisão | Situação atual |
| Configuração do Render | `render.yaml` dentro do repositório | O serviço é recriado pelo Blueprint | Situação atual |
| Fotos originais e logos (SVG) | Arquivos do projeto (`banner-bolos/`, `logos/`) | Guardar fora do repositório também | Situação atual |
| Domínio docesdajaci.com.br | Hostinger (titular: Kleber) | Renovar antes do vencimento, por volta de dezembro de 2027; renovação automática ligada [A CONFIRMAR] | Situação atual: registrado por 1 ano |
| Segredos | Não existem neste projeto | Se surgirem, ficam só no painel do Render | Situação atual |

## 4. Rotina

| Quando | O que eu faço |
|---|---|
| A cada mudança | Commit e push na `main` (isso já é o backup do código) |
| A cada revisão entregue | Guardo o zip completo em `entregas/AAAA-MM-DD-revNN-assunto/` |
| A cada 3 meses (proposta) | Baixo um zip do repositório pelo GitHub (*Code → Download ZIP*) e guardo fora do computador [A DEFINIR: onde] |
| Todo ano | Renovo o domínio na Hostinger. Próximo vencimento: daqui a 1 ano, por volta de dezembro de 2027 (anoto o dia exato que aparece no painel) |

## 5. Como eu recupero (cenários)

| Cenário | Passos |
|---|---|
| Publiquei algo errado | Desfaço o commit no VS Code (*Revert*) e faço push: o Render publica a versão anterior. Se o painel do Render oferecer voltar a uma publicação anterior, também posso usar [A CONFIRMAR]. Depois corrijo com calma. |
| Apaguei arquivos no computador | Clono o repositório de novo (`git clone`) ou baixo o zip do GitHub. |
| Perdi o repositório do GitHub | Crio um repositório novo a partir da minha cópia local ou do último zip completo de `entregas/` e ligo de novo no Render. |
| O serviço do Render foi apagado | Render → New → Blueprint → escolho o repositório. Depois refaço o domínio personalizado (README, seção 5). |
| O Render ficou fora do ar por muito tempo | Veja o DOC-47 (continuidade). |
| Perdi o acesso a uma conta | Recupero pelo e-mail da conta; veja o DOC-49 para saber qual e-mail é de qual conta. |

## 6. Teste da recuperação (proposta)

Uma vez por ano eu recrio o site num serviço de teste do Render a partir do repositório, confiro que ele abre igual e apago o serviço de teste. Registro a data no histórico abaixo.

## Histórico de revisões

| Versão | Data | Responsável | Descrição |
|---|---|---|---|
| 1.0 | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão (Revisão 04 do projeto) |
| 1.1 | 06/12/2026 | Kleber Franzotti das Neves | Preenchi os itens confirmados: titular da Hostinger, verificação em duas etapas, renovação do domínio e aviso de falha do Render |
| 1.2 | 07/12/2026 | Kleber Franzotti das Neves | Documento aprovado e em vigor (Revisão 08); as propostas continuam marcadas como Proposta até serem implantadas |
