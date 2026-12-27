# Doces da Jaci — site vitrine

Este é o site de uma página que eu fiz para a confeitaria **Doces da Jaci** (Mogi Mirim, SP). Ele mostra os doces com foto, porção e preço, e cada doce tem um botão que abre o WhatsApp **(19) 99945-7219** já com o nome do doce escrito.
O site não tem loja, carrinho, formulário nem pagamento: todo pedido é combinado no WhatsApp.

- Endereço oficial: **https://docesdajaci.com.br/** (domínio na Hostinger, ligado ao Render e no ar desde 06/12/2026)
- Endereço no Render: **https://doces-da-jaci.onrender.com**
- Hospedagem: **Render, site estático** (plano gratuito)
- Versão atual: **1.2.12 (Revisão 21, 27/12/2026)**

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
├── public/                  ← tudo o que vai para a internet (o Render publica só esta pasta)
│   ├── index.html           ← a página do site (produtos, preços, links)
│   ├── 404.html             ← página de "endereço não encontrado"
│   ├── robots.txt           ← orientação para o Google
│   ├── sitemap.xml          ← lista de páginas para o Google
│   ├── css/estilo.css       ← cores, tamanhos e layout
│   ├── css/fontes.css       ← fontes Lobster e Lora (arquivos locais)
│   ├── fontes/              ← arquivos das fontes (.woff2)
│   └── img/                 ← fotos, logos, ícone e imagem de compartilhamento
├── tests/site.test.js       ← testes automáticos (npm test)
├── scripts/servidor.js      ← servidor local para ver o site (npm start)
├── scripts/cabecalhos.js    ← lê os cabeçalhos de segurança do render.yaml
├── docs/
│   ├── *.md                 ← guias: contexto, manutenção, segurança, checklists
│   ├── fontes/              ← textos editáveis da documentação (Markdown)
│   │   ├── requisitos/      ← fichas Volere: RF, RN, RNF e UC
│   │   ├── documentos/      ← DOC-46, 47, 48, 49, 51, 55, 56 e 57
│   │   └── diagramas.md     ← caderno com os 8 diagramas
│   ├── diagramas/           ← fontes Mermaid (.mmd), SVG e PNG
│   ├── pdf/                 ← PDFs gerados (não edito à mão)
│   └── previas/             ← imagens do site em computador, tablet e celular
├── ferramentas/documentacao/ ← gera os diagramas e os PDFs (tem package.json próprio)
├── render.yaml              ← configuração do Render (build, cabeçalhos de segurança, cache)
├── package.json             ← comandos npm (sem dependências)
├── .node-version            ← Node.js 22
├── .gitignore / .gitattributes
└── README.md                ← este arquivo
```

Não há etapa de "build": eu escrevo o HTML e o CSS à mão e eles são publicados como estão.
**Não preciso instalar nada** além do Node.js 22 para o site (nenhuma dependência no `package.json`).
Todo o código está comentado linha a linha, em primeira pessoa.

## 2. Ver o site no computador

1. Instalo o **Node.js 22 LTS** (https://nodejs.org).
2. Abro a pasta do projeto no terminal (no VS Code: *Terminal → Novo terminal*).
3. Rodo:
   - Prompt de Comando (cmd), Linux ou Mac: `npm start`
   - PowerShell: `npm.cmd start` (o PowerShell bloqueia o `npm`)
4. Abro **http://localhost:3000** no navegador. Para parar: `Ctrl+C`.

O servidor local usa os **mesmos cabeçalhos de segurança** do `render.yaml`, então o que funciona aqui funciona no Render.
Abrir o `index.html` com duplo clique também mostra o site, mas sem os cabeçalhos.

## 3. Testes

```
npm test          (no PowerShell: npm.cmd test)
```

Resultado esperado no final: `# pass 21` e `# fail 0`.

O que os meus testes conferem (`tests/site.test.js`):
- todo arquivo citado no HTML existe (foto, CSS, fonte, ícone);
- nenhum estilo ou JavaScript dentro do HTML (senão a política de segurança bloquearia);
- toda imagem tem texto alternativo (`alt`), largura e altura;
- nada é carregado de outro site (fontes e imagens são locais);
- título, descrição, endereço canônico, Open Graph e dados para o Google (JSON-LD válido);
- todos os links de WhatsApp vão para **5519999457219** e abrem em nova aba com `rel="noopener noreferrer"`;
- os 8 produtos têm foto, nome, preço em reais e botão de pedido;
- os cabeçalhos de segurança estão no `render.yaml`;
- `robots.txt` e `sitemap.xml` apontam para o domínio;
- as duas páginas e o `:root` do CSS declaram `color-scheme: only light` (o site fica sempre claro).

**O Render roda os testes antes de publicar** (`buildCommand: node --test` no `render.yaml`). Se algum falhar, o site novo não sobe e o antigo continua no ar.
Quando eu acrescento ou tiro produtos, ajusto o número esperado no teste "cada produto tem foto, nome, preço e botão de pedido".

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

- **Preço ou texto:** edito o bloco do produto em `public/index.html` (cada produto começa com um comentário com o nome dele).
- **Produto novo:** copio um bloco `<li class="produto">...</li>` inteiro da mesma categoria (Bolos, Bolo gelado ou Travessas) e troco foto, nome, textos, preço e o nome no link do WhatsApp. Depois atualizo o número da categoria na barra de categorias (`<span class="contador">`).
- **Foto nova:** salvo em `public/img/` em `.webp`, com até 900 px no lado maior e **nome novo** (o navegador guarda as fotos por 7 dias).
- Depois de qualquer mudança: `npm test` → 0 falhas → commit → push.

## 7. Segurança

Detalhes em [docs/seguranca.md](docs/seguranca.md). Resumo:

- **Sem código no servidor, sem banco de dados, sem formulário e sem JavaScript.** O site não recebe nem guarda dados de ninguém.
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

Para trocar uma cor, altero só a variável no topo de `public/css/estilo.css`.
Logos originais (SVG e PNG): pasta `logos/` dos arquivos do projeto.

## 10. Documentação (Volere, diagramas e PDFs)

| Onde | O que tem |
|---|---|
| [docs/contexto-projeto.md](docs/contexto-projeto.md) | Contexto do projeto: regras, pessoas, decisões e pendências |
| [docs/guia-de-manutencao.md](docs/guia-de-manutencao.md) | Como mudar preço, texto, foto e produto |
| [docs/seguranca.md](docs/seguranca.md) | Cada cabeçalho de segurança, o que faz e como mudar |
| [docs/checklists.md](docs/checklists.md) | Listas de conferência: commit, publicação, domínio, datas |
| `docs/fontes/requisitos/` | Fichas no modelo Volere: **6 RF**, **4 RN**, **12 RNF** e **4 UC** |
| `docs/fontes/documentos/` | DOC-46 Backup e recuperação, DOC-47 Continuidade, DOC-48 Monitoramento, DOC-49 Inventário de contas e acessos, DOC-51 Manual da proprietária, DOC-55 Guia de contribuição, DOC-56 Versionamento, DOC-57 Plano de testes |
| `docs/diagramas/` | Diagramas 01, 03, 05, 11, 13, 14, 15, 16 e o fluxo de cada caso de uso (`.mmd`, `.svg`, `.png`) |
| `docs/pdf/` | Todos os documentos acima em PDF, com o rodapé "RÓTULO — Doces da Jaci — página/total" |
| [docs/previas/](docs/previas/) | Imagens do site em computador, tablet e celular |

Os documentos do modelo Spin sobre LGPD (35 a 41), rotação de chaves (50) e o modelo de dados (MER) **não se aplicam**: o site não coleta dados, não tem segredos nem banco. O manual do usuário (51) virou o **Manual da proprietária**, para a Jaciane. O modelo do Spin não tem plano de testes numerado, então eu criei o **DOC-57**.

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
| `scripts.start` | `npm start` liga o servidor local (`scripts/servidor.js`) |
| `scripts.test` | `npm test` roda os testes (`node --test`) |
| `engines.node` | Avisa que o projeto precisa do Node.js 22 ou mais novo |

## 12. Histórico de versões

| Versão | Data | O que mudou |
|---|---|---|
| 1.2.3 (Rev. 12) | 15/12/2026 | Troquei o cartão da travessa de uva pelas encomendas de Natal, com o texto definido pela confeitaria: "Encomendas para o Natal até o dia 20/12/2026", os sabores Travessa de Uva, Travessa de Morango e Torta de Limão, e "Disponível nos tamanhos" 1 L R$ 70,00 (serve de 4 a 6 pessoas) e 2 L R$ 140,00 (serve de 10 a 14 pessoas). A foto continua a da travessa de uva (a única que existe). Os botões abrem o WhatsApp com "Olá! Quero encomendar para o Natal, tamanho 1 L (ou 2 L). Sabor: ", e o cliente completa o sabor. O contador da categoria Travessas passou de 1 para 3. O restante do site não mudou. Atualizei RF001, RF002, RF006, RN03, UC01, UC02, os DOCs 47, 48, 51 e 57, o guia de manutenção, os checklists e o contexto do projeto. |
| 1.2.4 (Rev. 13) | 15/12/2026 | No cartão das encomendas de Natal, troquei a foto única por um carrossel só com CSS: a foto da travessa de uva e as ilustrações da travessa de morango e da torta de limão (`travessa-morango.webp` e `torta-limao.webp`, imagens ilustrativas até existirem fotos reais) deslizam para o lado a cada 1 segundo. Com o mouse em cima, o carrossel para; com "reduzir movimento", fica parado na foto da uva. No celular, subi o enquadramento das imagens (`object-position: 50% 32%`) para as frutas aparecerem. Teste novo CT17 (22 testes). Atualizei RF001, RNF008, UC01, os DOCs 51 e 57, o guia de manutenção e o contexto do projeto. |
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
