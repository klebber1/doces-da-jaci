# Doces da Jaci — site vitrine

Este é o site de uma página que eu fiz para a confeitaria **Doces da Jaci** (Mogi Mirim, SP). Ele mostra os doces com foto, porção e preço, e cada doce tem um botão que abre o WhatsApp **(19) 99945-7219** já com o nome do doce escrito.
O site não tem loja, carrinho, formulário nem pagamento: todo pedido é combinado no WhatsApp.

- Endereço oficial: **https://docesdajaci.com.br/** (domínio na Hostinger, ligado ao Render e no ar desde 06/12/2026)
- Endereço no Render: **https://doces-da-jaci.onrender.com**
- Hospedagem: **Render, site estático** (plano gratuito)
- Versão atual: **1.5.3 (Revisão 30, 28/12/2026)**

## Sumário

1. [Estrutura de pastas](#1-estrutura-de-pastas)
2. [Ver o site no computador](#2-ver-o-site-no-computador)
3. [Testes](#3-testes)
4. [Publicar no Render](#4-publicar-no-render)
5. [Ligar o domínio docesdajaci.com.br](#5-ligar-o-domínio-docesdajacicombr)
6. [Mudar preços, textos e produtos](#6-mudar-preços-textos-e-produtos)
7. [Segurança](#7-segurança)
8. [Acessibilidade e responsividade](#8-acessibilidade-e-responsividade)
9. [Identidade visual](#9-identidade-visual)
10. [Documentação (Volere, diagramas e PDFs)](#10-documentação-volere-diagramas-e-pdfs)
11. [O package.json, explicado](#11-o-packagejson-explicado)
12. [Histórico de versões](#12-histórico-de-versões)

## 1. Estrutura de pastas

```
doces-da-jaci/
├── src/                     ← código-fonte do site (é aqui que eu edito)
│   ├── index.html           ← modelo da página; o cardápio entra nas marcas @categorias e @cardapio
│   ├── 404.html             ← página de "endereço não encontrado"
│   ├── robots.txt, sitemap.xml, favicon.ico
│   ├── dados/cardapio.json  ← preços, nomes, descrições, fotos e mensagens do WhatsApp
│   ├── css/                 ← estilo.css (índice) + base, layout, componentes, responsivo e fontes
│   ├── fontes/              ← arquivos das fontes (.woff2)
│   └── img/                 ← marca/ (logos e ícones), produtos/ (fotos) e icones-v2.svg
├── scripts/construir.js     ← monta o site em dist/ (cardápio, CSS junto, sem comentários)
├── scripts/servidor.js      ← servidor local para ver o site (npm start)
├── scripts/cabecalhos.js    ← lê os cabeçalhos de segurança do render.yaml
├── tests/unidade/           ← testes que o Render roda antes de publicar (npm test)
├── tests/navegador/         ← testes num navegador real: celular, monitor e acessibilidade
├── dist/                    ← site pronto, gerado pela construção (não vai para o Git)
├── docs/
│   ├── *.md                 ← guias: contexto, manutenção, segurança, checklists
│   ├── fontes/              ← textos editáveis da documentação (Markdown)
│   │   ├── requisitos/      ← fichas Volere: RF, RN, RNF e UC
│   │   ├── documentos/      ← DOC-55, 56 e 57 (os 46, 47, 48, 49 e 51 ficam fora do repositório)
│   │   └── diagramas.md     ← caderno com os diagramas
│   ├── diagramas/           ← fontes Mermaid (.mmd) e SVG (os PNG são gerados e não vão para o Git)
│   └── previas/             ← imagens do site em computador, tablet e celular
├── ferramentas/documentacao/ ← gera os diagramas e os PDFs (tem package.json próprio)
├── render.yaml              ← configuração do Render (build, pasta publicada, redirecionamentos, cabeçalhos, cache)
├── package.json             ← comandos npm (sem dependências)
├── .node-version            ← Node.js 22
├── .editorconfig, .gitignore, .gitattributes
└── README.md                ← este arquivo
```

Desde a versão 1.3.0 existe uma etapa de construção: `npm run construir` (ou `npm start` e `npm test`, que já constroem) lê o `src/` e grava o site pronto em `dist/`, sem comentários. O Render faz o mesmo antes de publicar.
**Não preciso instalar nada** além do Node.js 22 para o site (nenhuma dependência no `package.json`).
O código leva só os comentários necessários e pertinentes, em primeira pessoa.

## 2. Ver o site no computador

1. Instalo o **Node.js 22 LTS** (https://nodejs.org).
2. Abro a pasta do projeto no terminal (no VS Code: *Terminal → Novo terminal*).
3. Rodo:
   - Prompt de Comando (cmd), Linux ou Mac: `npm start`
   - PowerShell: `npm.cmd start` (o PowerShell bloqueia o `npm`)
4. Abro **http://localhost:3000** no navegador. Para parar: `Ctrl+C`. O `npm start` constrói o site antes de ligar o servidor.

O servidor local usa os **mesmos cabeçalhos de segurança** do `render.yaml`, então o que funciona aqui funciona no Render.
O servidor só aceita conexões do próprio computador. Ele não simula os redirecionamentos do `render.yaml`.

## 3. Testes

```
npm test          (no PowerShell: npm.cmd test)
```

Resultado esperado no final: `# pass 28` e `# fail 0`.

O que os testes de `tests/unidade/site.test.js` conferem no site construído (`dist/`):
- todo arquivo citado no HTML existe (foto, CSS, fonte, ícone);
- nenhum estilo ou JavaScript dentro do HTML (senão a política de segurança bloquearia);
- toda imagem tem texto alternativo (`alt`), largura e altura;
- nada é carregado de outro site (fontes e imagens são locais);
- título, descrição, endereço canônico, Open Graph e dados para o Google (JSON-LD válido);
- todos os links de WhatsApp vão para **5519999457219** e abrem em nova aba com `rel="noopener noreferrer"`;
- os 8 produtos têm foto, nome, preço em reais (também para o leitor de tela) e botão de pedido;
- os cabeçalhos de segurança e os redirecionamentos das imagens antigas estão no `render.yaml`;
- `robots.txt` e `sitemap.xml` apontam para o domínio, e o sitemap tem a data do dia;
- as duas páginas e o CSS declaram `color-scheme: only light` (o site fica sempre claro);
- a construção: `cardapio.json` válido, nenhum comentário publicado, mensagens do WhatsApp e preços no formato certo.

**O Render constrói e roda esses testes antes de publicar** (`buildCommand` no `render.yaml`). Se algo falhar, o site novo não sobe e o antigo continua no ar.

**Testes no navegador** (só no meu computador, não no Render): `npm run teste:navegador`. Eles abrem o site no Chromium em 6 tamanhos de tela (celular pequeno, celular em pé, iPhone e Android deitados, notebook e monitor grande) e conferem que não há rolagem para o lado, que o logo e a foto cabem no celular deitado, que o axe-core não acha falhas de acessibilidade (WCAG A e AA), que fotos e links funcionam, que a CSP não bloqueia nada e que o link "Pular para o cardápio" funciona pelo teclado. Na primeira vez: `cd tests/navegador`, `npm install` e `npx playwright install chromium`.

## 4. Publicar no Render

> Commit, push e publicação são feitos só por mim, pelo VS Code.

1. O projeto fica no repositório `klebber1/doces-da-jaci` (GitHub), branch `main`.
2. No Render: **New → Blueprint** → escolho o repositório. O Render lê o `render.yaml` e cria o site estático `doces-da-jaci`.
3. Endereço no Render: `https://doces-da-jaci.onrender.com` (publicado em 06/12/2026).
4. Confiro: fotos, preços, botões do WhatsApp e um endereço inexistente (por exemplo `/teste`).
5. A partir daí, **cada push na `main` publica sozinho** (`autoDeploy: true`). Para ver se o commit certo subiu: aba *Events* do serviço.

Sites estáticos no Render não "dormem" como os serviços web gratuitos: são servidos por CDN, com HTTPS automático e compressão.

**Conferido no site publicado em 07/12/2026** (MDN HTTP Observatory, com a Revisão 05 no ar): os cabeçalhos de segurança, o redirecionamento de HTTP para HTTPS e a ausência de cookies. Todos os itens passaram.

**Ainda a conferir no site publicado:**
- qual página o Render mostra para endereços inexistentes (o nosso `404.html`);
- o redirecionamento do `www` e o certificado (Qualys SSL Labs);
- o Observatory de novo, depois de publicar a CSP com `default-src 'none'`.

## 5. Ligar o domínio docesdajaci.com.br

O domínio está na **Hostinger** e foi ligado ao Render em 06/12/2026. Passo a passo que eu segui (conforme a documentação do Render e da Hostinger, lida em 06/12/2026):

1. No Render, no serviço: *Settings → Custom Domains → + Add Custom Domain* → `docesdajaci.com.br` → *Save*. O Render acrescenta sozinho o `www.docesdajaci.com.br` e redireciona o www para o endereço sem www.
2. Na Hostinger: *Domínios → docesdajaci.com.br → DNS / Nameservers → DNS records*.
3. Apago os registros antigos do domínio: **A** com nome `@`, **CNAME** com nome `www` e qualquer **AAAA**.
4. Crio **A**: nome `@`, valor `216.24.57.1`.
5. Crio **CNAME**: nome `www`, valor `doces-da-jaci.onrender.com`.
6. Volto ao Render e clico em **Verify** ao lado de cada domínio (a propagação pode levar até 24 horas).
7. O certificado HTTPS é emitido automaticamente. Abro `https://docesdajaci.com.br` e confiro.
8. Compartilho o link no WhatsApp para ver a prévia com o logo.

Se houver registro **CAA** na Hostinger, ele precisa liberar `letsencrypt.org` e `pki.goog`.

## 6. Mudar preços, textos e produtos

Passo a passo completo em [docs/guia-de-manutencao.md](docs/guia-de-manutencao.md). Resumo:

- **Preço, texto ou mensagem do WhatsApp:** edito o produto em `src/dados/cardapio.json`.
- **Produto novo:** copio um produto inteiro no `cardapio.json`, na categoria certa, e troco os campos. A barra de categorias e o número de cada categoria se atualizam sozinhos; só ajusto o total esperado no teste.
- **Foto nova:** salvo em `src/img/produtos/` em `.webp`, com até 900 px no lado maior e **nome novo** (o navegador guarda as fotos por 7 dias).
- Depois de qualquer mudança: `npm test` → 0 falhas → commit → push.

## 7. Segurança

Detalhes em [docs/seguranca.md](docs/seguranca.md). Resumo:

- **Sem código no servidor, sem banco de dados, sem formulário e sem cookies.** O único JavaScript é o contador de visitas GoatCounter (desde a versão 1.4.0), guardado no próprio site; ele conta visitas e cliques de forma agregada e não identifica ninguém.
- **HTTPS** obrigatório (o Render redireciona HTTP para HTTPS) e **HSTS**.
- **Política de segurança de conteúdo (CSP)** rígida: a página só carrega arquivos do próprio site; scripts proibidos; não pode ser colocada dentro de outro site (`frame-ancestors 'none'`).
- **Fontes locais:** nenhuma visita é informada ao Google Fonts ou a outro serviço.
- Outros cabeçalhos: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`.
- Todos ficam no `render.yaml` (fonte única), conferidos pelos testes e repetidos pelo servidor local.
- Sem cookies e sem rastreamento: não há aviso de cookies a exibir.

## 8. Acessibilidade e responsividade

- Layout que se adapta a computador, tablet e celular. Conferi em 1366, 768 e 375 px de largura, sem rolagem lateral (06/12/2026, navegador Chromium).
- No celular, um botão redondo do WhatsApp fica sempre visível; o rodapé tem espaço extra para o botão não cobrir o texto.
- Contraste: botões e preços usam o laranja escuro `#B85A2C` (4,6:1 com branco); textos em marrom `#5B3A29` (9,2:1). O laranja do logo `#E8804F` fica só em detalhes, porque com texto branco ele não atinge o mínimo de leitura (2,7:1).
- Toda imagem tem descrição; o ícone do WhatsApp é decorativo e os botões têm texto.
- Foco visível ao navegar pelo teclado; animações desligadas para quem pediu "reduzir movimento" no sistema.
- Sempre claro: o site só tem a versão clara. Declaro `<meta name="color-scheme" content="only light">` nas duas páginas e `color-scheme: only light` no `:root` do CSS. A palavra `only` proíbe o navegador de escurecer a página sozinho, como fazia o modo escuro automático do Chrome no Android (fundo marrom escuro). Limite: o modo escuro do Samsung Internet pode ignorar essa declaração; nesse caso, só a configuração do próprio celular resolve. Fontes: developer.chrome.com/blog/auto-dark-theme e developer.mozilla.org (propriedade `color-scheme`).

## 9. Identidade visual

| Item | Valor |
|---|---|
| Fonte dos títulos | Lobster (a do nome no logo) |
| Fonte dos textos | Lora |
| Creme | `#F8D7AE` |
| Creme claro (fundo) | `#FFF3E3` |
| Laranja do logo | `#E8804F` |
| Laranja forte (botões e preços) | `#B85A2C` |
| Marrom | `#5B3A29` |
| Pêssego | `#F4B98A` |

Para trocar uma cor, altero só a variável no `:root` de `src/css/base.css`.
Logos originais (SVG e PNG): pasta `logos/` dos arquivos do projeto.

## 10. Documentação (Volere, diagramas e PDFs)

| Onde | O que tem |
|---|---|
| [docs/contexto-projeto.md](docs/contexto-projeto.md) | Contexto do projeto: regras, pessoas, decisões e pendências |
| [docs/guia-de-manutencao.md](docs/guia-de-manutencao.md) | Como mudar preço, texto, foto e produto |
| [docs/seguranca.md](docs/seguranca.md) | Cada cabeçalho de segurança, o que faz e como mudar |
| [docs/checklists.md](docs/checklists.md) | Listas de conferência: commit, publicação, domínio, datas |
| `docs/fontes/requisitos/` | Fichas no modelo Volere: **6 RF**, **4 RN**, **12 RNF** e **4 UC** |
| `docs/fontes/documentos/` | DOC-55 Guia de contribuição, DOC-56 Versionamento, DOC-57 Plano de testes. Os DOC-46 (backup), DOC-47 (continuidade), DOC-48 (monitoramento), DOC-49 (inventário de contas) e DOC-51 (manual da proprietária) têm dados das contas e, desde 28/12/2026, ficam fora do repositório, guardados com a documentação privada do projeto. |
| `docs/diagramas/` | Diagramas 01, 03, 05, 11, 13, 14, 15, 16 e o fluxo de cada caso de uso (`.mmd` e `.svg`) |
| `docs/pdf/` | PDFs gerados pela ferramenta. Desde a versão 1.3.0 ficam fora do Git (estão no `.gitignore`) e vão só nas entregas |
| [docs/previas/](docs/previas/) | Imagens do site em computador, tablet e celular |

Os documentos do modelo que eu reaproveitei de um projeto anterior sobre LGPD (35 a 41), rotação de chaves (50) e o modelo de dados (MER) **não se aplicam**: o site não coleta dados, não tem segredos nem banco. O manual do usuário (51) virou o **Manual da proprietária**, para a Jaciane. Esse modelo não tem plano de testes numerado, então eu criei o **DOC-57**.

A cada revisão eu entrego também um zip separado com **toda a documentação em PDF** (`doces-da-jaci-documentacao-revNN-pdf.zip`).

**Para gerar os diagramas e os PDFs de novo** (depois de editar um `.md` ou `.mmd`):

```
cd ferramentas/documentacao
npm install                      (só na primeira vez; no PowerShell: npm.cmd install)
npx playwright install chromium  (só na primeira vez)
npm run tudo                     (no PowerShell: npm.cmd run tudo)
```

Essa ferramenta tem o próprio `package.json` (marked, mermaid e playwright), separado do site, que continua sem dependências.

## 11. O package.json, explicado

O formato JSON não aceita comentários, então eu explico aqui cada campo do `package.json` da raiz:

| Campo | Para quê |
|---|---|
| `name` | Nome do projeto: `doces-da-jaci` |
| `version` | Versão atual (veja o histórico abaixo) |
| `private` | `true` impede publicar o projeto no npm por engano |
| `description` | Uma linha dizendo o que é o projeto |
| `scripts.construir` | `npm run construir` monta o site em `dist/` (`scripts/construir.js`) |
| `scripts.start` | `npm start` constrói e liga o servidor local (`scripts/servidor.js`) |
| `scripts.test` | `npm test` constrói e roda os testes de `tests/unidade/` |
| `scripts.teste:navegador` | `npm run teste:navegador` constrói e roda os testes no navegador |
| `engines.node` | Avisa que o projeto precisa do Node.js 22 ou mais novo |

## 12. Histórico de versões

| Versão | Data | O que mudou |
|---|---|---|
| 1.2.3 (Rev. 12) | 15/12/2026 | Troquei o cartão da travessa de uva pelas encomendas de Natal, com o texto definido pela confeitaria: "Encomendas para o Natal até o dia 20/12/2026", os sabores Travessa de Uva, Travessa de Morango e Torta de Limão, e "Disponível nos tamanhos" 1 L R$ 70,00 (serve de 4 a 6 pessoas) e 2 L R$ 140,00 (serve de 10 a 14 pessoas). A foto continua a da travessa de uva (a única que existe). Os botões abrem o WhatsApp com "Olá! Quero encomendar para o Natal, tamanho 1 L (ou 2 L). Sabor: ", e o cliente completa o sabor. O contador da categoria Travessas passou de 1 para 3. O restante do site não mudou. Atualizei RF001, RF002, RF006, RN03, UC01, UC02, os DOCs 47, 48, 51 e 57, o guia de manutenção, os checklists e o contexto do projeto. |
| 1.2.4 (Rev. 13) | 15/12/2026 | No cartão das encomendas de Natal, troquei a foto única por um carrossel só com CSS: a foto da travessa de uva e as ilustrações da travessa de morango e da torta de limão (`travessa-morango.webp` e `torta-limao.webp`, imagens ilustrativas até existirem fotos reais) deslizam para o lado a cada 1 segundo. Com o mouse em cima, o carrossel para; com "reduzir movimento", fica parado na foto da uva. No celular, subi o enquadramento das imagens (`object-position: 50% 32%`) para as frutas aparecerem. Teste novo CT17 (22 testes). Atualizei RF001, RNF008, UC01, os DOCs 51 e 57, o guia de manutenção e o contexto do projeto. |
| 1.5.3 (Rev. 30) | 28/12/2026 | Foto nova do bolo de coco gelado (`coco-gelado-v2.webp`, sem fundo, mesmo tamanho); apaguei `coco-gelado.webp` e o endereço antigo redireciona para a foto nova. |
| 1.5.2 (Rev. 29) | 28/12/2026 | Correção: o ícone do Instagram não aparecia para quem já tinha visitado o site, porque o navegador guardava o `icones.svg` antigo por 7 dias. O arquivo passou a se chamar `icones-v2.svg`, e o teste CT28 avisa se ele mudar sem trocar de nome. Rodapé com os ícones de Instagram, e-mail, Facebook e TikTok lado a lado; Facebook e TikTok com "Em breve", sem link. |
| 1.5.1 (Rev. 28) | 28/12/2026 | Taxa de entrega no quadro "Entrega ou retirada": "a consultar pelo WhatsApp, informada antes de fechar o pedido". |
| 1.5.0 (Rev. 27) | 28/12/2026 | Informações do pedido em "Como pedir": entrega em Mogi Mirim e Mogi Guaçu no horário combinado, retirada no Jd. Silvania, atendimento todos os dias das 8h às 18h e pagamento em dinheiro, Pix ou cartão. Ícone do Instagram no rodapé, com os cliques contados (`instagram-rodape`) e citado no aviso de privacidade. 37 testes de unidade e 12 no navegador. |
| 1.4.2 (Rev. 26) | 28/12/2026 | Só documentação: tirei os nomes de outros projetos; onde eu reaproveitei modelos, o texto diz apenas que vieram de um projeto anterior. O site não mudou. |
| 1.4.1 (Rev. 25) | 28/12/2026 | Só documentação: os DOC-46, 47, 48, 49 e 51, que têm dados das contas, saíram do repositório (continuam no histórico do Git) e ficam com a documentação privada do projeto. O site não mudou. |
| 1.4.0 (Rev. 24) | 28/12/2026 | Contador de visitas e de cliques no WhatsApp (GoatCounter, sem cookies, arquivo original guardado em `src/js/`), CSP com `script-src 'self'` e `connect-src` só para a conta `docesdajaci`, aviso no rodapé e página `privacidade.html` (responsável, contato e guarda de 12 meses dos dados dos pedidos). 35 testes de unidade e 12 no navegador. |
| 1.3.1 (Rev. 23) | 28/12/2026 | Fotos maiores dos bolos de fubá, laranja e limão, que estão em suportes altos: opção `"ampliar"` no `cardapio.json` e classe `produto__foto--ampliada` no CSS. O bolo fica com largura próxima à do bolo de cenoura, sem cortar as laterais. |
| 1.3.0 (Rev. 22) | 28/12/2026 | Reorganização do projeto depois da varredura de 27/12/2026, sem mudar textos, fotos nem links. Código-fonte em `src/` e site construído em `dist/` por `scripts/construir.js`, que monta o cardápio a partir de `src/dados/cardapio.json` e publica sem comentários (index.html de 29,8 KB para 15,4 KB, CSS de 22,9 KB para 8,4 KB). CSS dividido em base, layout, componentes e responsivo; CSS sem uso retirado; ícone do WhatsApp em `img/icones.svg`; `favicon.ico`; data do sitemap automática. Imagens em `img/marca/` e `img/produtos/`, com redirecionamento permanente dos endereços antigos. Celular deitado: o cardápio começa logo depois da primeira tela (antes 1,9 tela no iPhone e 3,3 no Android). Acessibilidade: nome do botão do topo no celular, link "Pular para o cardápio", preço lido depois do nome, aviso de nova aba, botão redondo dentro do rodapé e visível no alto contraste. Barra de categorias opaca, topo alinhado no monitor grande, prévia de compartilhamento completa. Segurança: CSP sem `data:`, servidor local mais robusto e só local, `package-lock.json` na ferramenta de documentação. PDFs e PNGs da documentação fora do Git. Comentários só os pertinentes. 28 testes de unidade e 9 no navegador (Playwright e axe-core). |
| 1.2.12 (Rev. 21) | 27/12/2026 | Logo novo, o mesmo do Instagram, que diz "Bolos e Doces da Jaci" (só o logo; os textos do site seguem "Doces da Jaci"): `logo-horizontal-v4.png` no topo e `logo-selo-v3.png` no rodapé, na página 404 e no JSON-LD. Ícones `favicon-v2.png` e `apple-touch-icon-v2.png` com o selo sem texto, e imagem de compartilhamento `og-v2.jpg`. Apaguei `logo-horizontal-v3.png`, `logo-selo-v2.png`, `logo-selo.png`, `favicon.png`, `apple-touch-icon.png` e `og.jpg`; os testes passaram a conferir os nomes novos. Descrição nova da torta de limão: "Base crocante, mousse cremosa de limão com chantilly e raspas de limão para decorar." |
| 1.2.11 (Rev. 20) | 27/12/2026 | Fotos novas dos bolos de laranja e de limão, com o prato inteiro e o fundo removido (`laranja-v2.webp` e `limao-v2.webp`; as antigas foram apagadas). Novos nomes e descrições dos bolos, nas palavras da confeitaria: "Bolo de fubá" (simples, com erva-doce ou com calda de goiabada), "Bolo de cenoura" (cobertura de brigadeiro ou casquinha durinha, também na versão formigueiro), "Bolo de laranja" (com ou sem calda) e "Bolo mousse de limão" (com raspas de limão), todos a R$ 25,00. A mensagem do WhatsApp dos bolos com versões já pergunta a versão. |
| 1.2.10 (Rev. 19) | 27/12/2026 | Travessas com o preço mínimo junto da foto: etiqueta "a partir de R$ 50,00" e cabeçalho "Sob encomenda, a partir de R$ 50,00." no lugar de "Sob consulta", para atender à Lei 10.962/2004. O botão passou a "Encomendar", com a mensagem "Olá! Quero encomendar: &lt;doce&gt;". O teste de produtos voltou a exigir valor em reais. |
| 1.2.9 (Rev. 18) | 27/12/2026 | Categoria Travessas de volta, sem data limite: travessa de uva, travessa de morango e torta de limão, só por encomenda, com a etiqueta "Sob consulta" no lugar do preço e o botão "Consultar", que abre o WhatsApp com "Olá! Quero encomendar e saber o preço: &lt;doce&gt;". Fotos novas `travessa-uva.webp`, `travessa-morango.webp` e `torta-limao.webp`. O teste de produtos passou a contar 8 e a aceitar "Sob consulta". |
| 1.2.8 (Rev. 17) | 27/12/2026 | Novos preços informados pela confeitaria: bolos de fubá com goiabada, cenoura com chocolate, laranja e limão de R$ 24,90 para R$ 25,00; bolo de coco gelado de R$ 10,00 para R$ 12,00 a unidade. |
| 1.2.7 (Rev. 16) | 22/12/2026 | Corrigi a barra de categorias: a borda de baixo dos botões aparecia cortada em algumas telas, porque a lista (que rola para o lado no celular) recorta o que passa da sua altura. Dei `.25rem` de folga em cima e embaixo da lista e tirei o mesmo valor do espaço interno da barra, que continua com a mesma altura. |
| 1.2.6 (Rev. 15) | 22/12/2026 | Tirei as encomendas de Natal (categoria Travessas e o atalho da barra), cujo prazo acabou em 20/12/2026, e apaguei `travessa-uva.webp`. Incluí o bolo de coco gelado (R$ 10,00 a unidade) na categoria nova "Bolo gelado", com a foto `coco-gelado.webp` (fundo removido com o modelo `isnet-general-use` da biblioteca `rembg`). |
| 1.2.5 (Rev. 14) | 15/12/2026 | Tirei o carrossel da Revisão 13: o cartão das encomendas de Natal voltou a mostrar só a foto da travessa de uva, como na Revisão 12. Apaguei as ilustrações `travessa-morango.webp` e `torta-limao.webp` e o teste CT17 (21 testes). No celular, subi o enquadramento da foto (`object-position: 50% 32%`) para as uvas aparecerem inteiras. Textos, sabores, tamanhos e preços não mudaram. As fotos reais da travessa de morango e da torta de limão entram depois. Atualizei RF001, RNF008, UC01, UC04, os DOCs 51, 55 e 57, o guia de manutenção e o contexto do projeto. |
| 1.2.2 (Rev. 11) | 15/12/2026 | O site passou a ficar sempre claro: em alguns navegadores de celular, o modo escuro automático deixava o fundo marrom escuro. Declarei `color-scheme: only light` no `<head>` das duas páginas e no `:root` do CSS. O layout não mudou. Teste novo (21 no total). Conferi no Chromium com o escurecimento forçado ligado: antes o fundo ficava marrom escuro, depois ficou creme. Atualizei a ficha RNF007 (versão 1.2), o DOC-57 (versão 1.2), o DOC-55, os casos de uso UC01 e UC04 e o contexto do projeto. |
| 1.2.1 (Rev. 10) | 14/12/2026 | Publiquei as Revisões 06, 07 e 08 por cima da 1.2.0, sem mudar o layout da página: a CSP com `default-src 'none'` (Rev. 06), o Plano de testes e o Manual da proprietária (Rev. 07) e as correções de documentação (Rev. 08). Atualizei a situação das fichas e documentos dessas revisões para "publicado em 14/12/2026" e reescrevi as linhas do contexto do projeto que tratavam de como ele é usado. |
| 1.2.0 (Rev. 09) | 14/12/2026 | Troquei a seção "Nossos doces" pelo cardápio "Cartões por categoria", escolhido entre 3 propostas: título "Nosso cardápio", barra de categorias presa no alto da tela (Bolos, Travessas e Como pedir, só com links internos, sem JavaScript), cartões com foto retangular e o preço numa etiqueta sobre a foto, carrossel de bolos no celular, cartão largo da travessa com um botão de pedido para cada tamanho (a mensagem do WhatsApp já informa o tamanho) e passo a passo "Como pedir". Produtos, preços e porções continuam os mesmos. Feita sobre a versão 1.1.1 (commit `f2efd7c`); as Revisões 06 a 08 ainda não foram publicadas. |
| 1.1.4 (Rev. 08) | 07/12/2026 | Corrigi divergências na documentação: o README e o `seguranca.md` agora registram o que o Observatory conferiu no ar; o contexto do projeto mostra a pasta certa da Revisão 07 e os próximos passos certos; os documentos 46 a 57 e o caderno de diagramas passaram de rascunho para "Em vigor"; a ficha RNF002 voltou a dizer que a versão 1.2 ainda não foi publicada. O código do site não mudou. |
| 1.1.3 (Rev. 07) | 07/12/2026 | Documentação nova: DOC-57 Plano de testes (níveis e tipos do ISTQB, testes de segurança do OWASP WSTG, testes de funcionalidade, roteiro de aceitação e registro de execuções) e DOC-51 Manual da proprietária (o site explicado para a Jaciane, sem termos técnicos). Ficha RNF005 na versão 1.2 e checklists com o roteiro de aceitação. O código do site não mudou. |
| 1.1.2 (Rev. 06) | 07/12/2026 | Rodei o MDN HTTP Observatory no site no ar e todos os itens passaram. Segui a única recomendação: a CSP agora bloqueia tudo por padrão (`default-src 'none'`) e libera só o CSS, as imagens e as fontes do próprio site. O teste dos cabeçalhos passou a conferir isso. Atualizei as fichas RNF001, RNF002, RNF009 e RNF011 (versão 1.2), o DOC-48 (versão 1.2), o diagrama 13, os checklists e os PDFs. |
| 1.1.1 (Rev. 05) | 06/12/2026 | Aumentei os logos: o do topo foi para 220 px no computador e 96 px no celular (imagem nova `logo-horizontal-v3.png`, 1080 px de largura), e o selo do rodapé foi para 260 px (imagem nova `logo-selo-v2.png`, 600 px). O CSS passou a ser conferido a cada visita (`no-cache` no `render.yaml`), para as mudanças de estilo aparecerem na hora. Apaguei a `logo-horizontal-v2.png`, que deixou de ser usada. |
| 1.1.0 (Rev. 04) | 06/12/2026 | Documentação no modelo Volere (6 RF, 4 RN, 12 RNF, 4 UC), 8 diagramas e 4 fluxos de caso de uso, documentos 46, 47, 48, 49, 55 e 56, todos com fonte editável e PDF; ferramenta para gerar diagramas e PDFs; todo o código comentado linha a linha e toda a documentação reescrita em primeira pessoa. Nenhuma mudança visual no site. |
| 1.0.2 (Rev. 03) | 06/12/2026 | Deixei o logo do topo legível no computador: ele passou de 72 px para 136 px de altura (64 px no celular) e troquei a imagem por uma versão de maior resolução (`logo-horizontal-v2.png`, 720 px de largura), gerada a partir do SVG original. Apaguei a imagem antiga `logo-horizontal.png`. |
| 1.0.1 (Rev. 02) | 06/12/2026 | Botões do WhatsApp abrem em nova aba no computador (`target="_blank"` com `rel="noopener noreferrer"`); teste novo confere isso em todos os links do WhatsApp. |
| 1.0.0 (Rev. 01) | 06/12/2026 | Primeira versão: layout "Vitrine" escolhido entre 3 opções; 5 produtos (bolos de fubá com goiabada, cenoura com chocolate, laranja e limão a R$ 24,90; travessa de uva 1 L R$ 70,00 e 2 L R$ 140,00, encomendas até 20/12/2026); fontes locais; cabeçalhos de segurança; página 404; robots e sitemap; 20 testes; documentação. |
