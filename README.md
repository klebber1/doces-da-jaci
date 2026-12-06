# Doces da Jaci — site vitrine

Site de uma página da confeitaria **Doces da Jaci** (Mogi Mirim, SP): mostra os doces com foto, preço e um botão que abre o WhatsApp **(19) 99945-7219** já com o nome do doce escrito.
Não tem loja, carrinho, formulário nem pagamento: todo pedido é feito pelo WhatsApp.

- Endereço oficial: **https://docesdajaci.com.br/** (domínio registrado; ainda **não publicado**)
- Hospedagem prevista: **Render, site estático** (plano gratuito)
- Versão atual: **1.0.0 (Revisão 01, 06/12/2026)**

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
10. [Documentos](#10-documentos)
11. [Histórico de versões](#11-histórico-de-versões)

## 1. Estrutura de pastas

```
site/
├── public/                 ← tudo o que vai para a internet (o Render publica só esta pasta)
│   ├── index.html          ← a página do site (produtos, preços, links)
│   ├── 404.html            ← página de "endereço não encontrado"
│   ├── robots.txt          ← orientação para o Google
│   ├── sitemap.xml         ← lista de páginas para o Google
│   ├── css/estilo.css      ← cores, tamanhos e layout
│   ├── css/fontes.css      ← fontes Lobster e Lora (arquivos locais)
│   ├── fontes/             ← arquivos das fontes (.woff2)
│   └── img/                ← fotos, logos, ícone e imagem de compartilhamento
├── tests/site.test.js      ← testes automáticos (npm test)
├── scripts/servidor.js     ← servidor local para ver o site (npm start)
├── scripts/cabecalhos.js   ← lê os cabeçalhos de segurança do render.yaml
├── docs/                   ← documentação (contexto, guias, checklists, prévias)
├── render.yaml             ← configuração do Render (build, cabeçalhos de segurança, cache)
├── package.json            ← comandos npm (sem dependências)
├── .node-version           ← Node.js 22
├── .gitignore / .gitattributes
└── README.md               ← este arquivo
```

Não há etapa de "build": o HTML e o CSS são escritos à mão e publicados como estão.
**Não precisa instalar nada** além do Node.js 22 (nenhuma dependência no `package.json`).

## 2. Ver o site no computador

1. Instale o **Node.js 22 LTS** (https://nodejs.org).
2. Abra a pasta do projeto no terminal (no VS Code: *Terminal → Novo terminal*).
3. Rode:
   - Prompt de Comando (cmd) ou Linux/Mac: `npm start`
   - PowerShell: `npm.cmd start` (o PowerShell bloqueia o `npm`)
4. Abra **http://localhost:3000** no navegador. Para parar: `Ctrl+C`.

O servidor local usa os **mesmos cabeçalhos de segurança** do `render.yaml`, então o que funciona aqui funciona no Render.
Abrir o `index.html` com duplo clique também mostra o site, mas sem os cabeçalhos.

## 3. Testes

```
npm test          (no PowerShell: npm.cmd test)
```

Resultado esperado no final: `# pass 20` e `# fail 0`.

O que os testes conferem (`tests/site.test.js`):
- todo arquivo citado no HTML existe (foto, CSS, fonte, ícone);
- nenhum `<style>`, `style="..."` ou JavaScript no HTML (senão a política de segurança bloquearia);
- toda imagem tem texto alternativo (`alt`), largura e altura;
- nada é carregado de outro site (fontes e imagens são locais);
- título, descrição, endereço canônico, Open Graph e dados para o Google (JSON-LD válido);
- todos os links de WhatsApp vão para **5519999457219**;
- os 5 produtos têm foto, nome, preço e botão de pedido;
- os cabeçalhos de segurança estão no `render.yaml`;
- `robots.txt` e `sitemap.xml` apontam para o domínio.

**O Render roda os testes antes de publicar** (`buildCommand: node --test` no `render.yaml`). Se algum falhar, o site novo não sobe e o antigo continua no ar.
Ao adicionar ou remover produtos, ajuste o número esperado no teste "cada produto tem foto, nome, preço e botão de pedido".

## 4. Publicar no Render

> Ainda não feito. Commit, push e publicação são feitos pelo Kleber.

1. Coloque o projeto num repositório (GitHub ou Bitbucket), branch `main`.
2. No Render: **New → Blueprint** → escolha o repositório. O Render lê o `render.yaml` e cria o site estático `doces-da-jaci`.
3. Aguarde o primeiro deploy. O endereço provisório será parecido com `https://doces-da-jaci.onrender.com` (se o nome já existir, o Render acrescenta um sufixo).
4. Abra o endereço e confira: fotos, preços, botões do WhatsApp e um endereço inexistente (ex.: `/teste`).
5. A partir daí, **cada push na `main` publica sozinho** (`autoDeploy: true`). Para ver se o commit certo subiu: aba *Events* do serviço.

Sites estáticos no Render não "dormem" como os serviços web gratuitos: são servidos por CDN, com HTTPS automático e compressão.

**A conferir no primeiro deploy** (não verificado ainda, porque o site não foi publicado):
- se o build com `node --test` roda no ambiente de site estático do Render;
- se o Render mostra o nosso `404.html` sozinho para endereços inexistentes;
- se os cabeçalhos aparecem na resposta (ver item 7).

## 5. Ligar o domínio docesdajaci.com.br

> Ainda não feito. Commit, push e publicação são feitos pelo Kleber.

1. No Render, no site: *Settings → Custom Domains → Add* → `docesdajaci.com.br` (e `www.docesdajaci.com.br`, se quiser).
2. O Render mostra quais registros DNS criar. Crie esses registros no painel onde o domínio foi registrado.
3. Aguarde a verificação; o certificado HTTPS é emitido automaticamente.
4. Abra `https://docesdajaci.com.br` e confira.
5. Compartilhe o link no WhatsApp para ver a prévia com o logo.

## 6. Mudar preços, textos e produtos

Passo a passo completo em [docs/guia-de-manutencao.md](docs/guia-de-manutencao.md). Resumo:

- **Preço ou texto:** edite o bloco do produto em `public/index.html` (cada produto começa com um comentário `<!-- Nome do produto -->`).
- **Produto novo:** copie um bloco `<li class="produto">...</li>` inteiro e troque foto, nome, textos, preço e o nome no link do WhatsApp.
- **Foto nova:** salve em `public/img/` em `.webp`, com até 900 px no lado maior e **nome novo** (o navegador guarda as fotos por 7 dias).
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

- Layout que se adapta a computador, tablet e celular. **Verificado** em 1366, 768 e 375 px de largura, sem rolagem lateral (06/12/2026, navegador Chromium).
- No celular, um botão redondo do WhatsApp fica sempre visível; o rodapé tem espaço extra para o botão não cobrir o texto.
- Contraste de texto: botões e preços usam o laranja escuro `#B85A2C` (contraste 4,6:1 com branco); textos em marrom `#5B3A29` (9,2:1). O laranja do logo `#E8804F` fica só em detalhes, porque com texto branco ele não atinge o mínimo de leitura (2,7:1).
- Toda imagem tem descrição; o ícone do WhatsApp é decorativo e os botões têm texto.
- Foco visível ao navegar pelo teclado; animações desligadas para quem pediu "reduzir movimento" no sistema.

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

Para trocar uma cor, altere só a variável no topo de `public/css/estilo.css`.
Logos originais (SVG e PNG): pasta `logos/` dos arquivos do projeto.

## 10. Documentos

| Arquivo | Conteúdo |
|---|---|
| [docs/contexto-projeto.md](docs/contexto-projeto.md) | Contexto para entregar à IA no início de cada sessão: regras, pessoas, decisões, pendências |
| [docs/guia-de-manutencao.md](docs/guia-de-manutencao.md) | Como mudar preço, texto, foto e produto, passo a passo |
| [docs/seguranca.md](docs/seguranca.md) | Cada cabeçalho de segurança, o que faz e como mudar |
| [docs/checklists.md](docs/checklists.md) | Listas de conferência: antes de cada commit, antes de publicar, domínio |
| [docs/previas/](docs/previas/) | Imagens do site em computador, tablet e celular |

## 11. Histórico de versões

| Versão | Data | O que mudou |
|---|---|---|
| 1.0.0 (Rev. 01) | 06/12/2026 | Primeira versão: layout "Vitrine" escolhido entre 3 opções; 5 produtos (bolos de fubá com goiabada, cenoura com chocolate, laranja e limão a R$ 24,90; travessa de uva 1 L R$ 70,00 e 2 L R$ 140,00, encomendas até 20/12/2026); fontes locais; cabeçalhos de segurança; página 404; robots e sitemap; 20 testes; documentação. |
