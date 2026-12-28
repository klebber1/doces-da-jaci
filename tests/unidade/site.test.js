// Testes do site já construído (dist/), sem dependências: só o node:test.
// O npm test e o Render rodam a construção antes; se um teste falhar, o
// Render não publica. Os testes no navegador ficam em tests/navegador/.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
// Minha função que lê os cabeçalhos do render.yaml.
const { lerCabecalhos } = require('../../scripts/cabecalhos');

const PUB = path.join(__dirname, '..', '..', 'dist');
const SRC = path.join(__dirname, '..', '..', 'src');
const ler = f => fs.readFileSync(path.join(PUB, f), 'utf8');
const PAGINAS = ['index.html', '404.html', 'privacidade.html'];
const WHATSAPP = 'https://wa.me/5519999457219';
const DOMINIO = 'https://docesdajaci.com.br/';

// Teste 1: os arquivos que o site precisa existem.
test('arquivos obrigatórios existem', () => {
  for (const f of ['index.html', '404.html', 'robots.txt', 'sitemap.xml', 'favicon.ico', 'css/estilo.css', 'css/fontes.css', 'img/icones-v2.svg', 'img/marca/og-v2.jpg', 'img/marca/favicon-v2.png', 'privacidade.html', 'js/goatcounter-v5.js']) {
    assert.ok(fs.existsSync(path.join(PUB, f)), `falta dist/${f}`);
  }
});

for (const pagina of PAGINAS) {
  const html = ler(pagina);

  test(`${pagina}: todo arquivo citado existe`, () => {
    const refs = [...html.matchAll(/(?:src|href)="([^"#]+)"/g)].map(m => m[1])
      .filter(u => !/^(https?:|mailto:|tel:)/.test(u));
    for (const m of html.matchAll(/srcset="([^"]+)"/g)) refs.push(...m[1].split(',').map(item => item.trim().split(' ')[0]));
    for (const r of refs) {
      const alvo = path.join(PUB, r.replace(/^\//, ''));
      assert.ok(r === '/' || fs.existsSync(alvo), `${pagina} cita ${r}, que não existe`);
    }
  });

  // Sem estilo escrito dentro do HTML, porque a minha CSP bloquearia.
  test(`${pagina}: sem <style> nem style="..." (exigência da CSP)`, () => {
    assert.ok(!/<style[\s>]/i.test(html), 'há <style> no HTML');
    assert.ok(!/\sstyle="/i.test(html), 'há atributo style="..."');
  });

  // O único script que executa é o contador, arquivo do próprio site, e só na página inicial.
  test(`${pagina}: só o script do contador (a CSP usa script-src 'self')`, () => {
    const codigo = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)].filter(s => !/application\/ld\+json/.test(s[1]));
    if (pagina === 'index.html') {
      assert.equal(codigo.length, 1, 'a página inicial deve ter só o script do contador');
      assert.equal(codigo[0][1], ' data-goatcounter="https://docesdajaci.goatcounter.com/count" async src="js/goatcounter-v5.js"');
      assert.equal(codigo[0][2].trim(), '', 'há código escrito dentro de <script>');
    } else {
      assert.equal(codigo.length, 0, `há <script> que executa código em ${pagina}`);
    }
    assert.ok(!/\son[a-z]+="/i.test(html), 'há atributo onclick/onload etc.');
  });

  // Toda imagem tem descrição (acessibilidade) e tamanho (evita a página "pular" ao carregar).
  test(`${pagina}: toda imagem tem alt, largura e altura`, () => {
    for (const m of html.matchAll(/<img\b[^>]*>/g)) {
      assert.match(m[0], /\salt="/, `imagem sem alt: ${m[0]}`);
      assert.match(m[0], /\swidth="\d+"/, `imagem sem width: ${m[0]}`);
      assert.match(m[0], /\sheight="\d+"/, `imagem sem height: ${m[0]}`);
    }
  });

  test(`${pagina}: nada carregado de outro site`, () => {
    const externos = [...html.matchAll(/<(?:link|script|img)\b[^>]*(?:src|href)="(https?:[^"]+)"/g)]
      .map(m => m[1]).filter(u => !u.startsWith(DOMINIO));
    assert.deepEqual(externos, [], 'recurso externo encontrado');
  });
}

test('index.html: idioma, título, descrição, canonical e Open Graph', () => {
  const html = ler('index.html');
  assert.match(html, /<html lang="pt-BR">/);
  assert.match(html, /<title>[^<]{10,}<\/title>/);
  assert.match(html, /<meta name="description" content="[^"]{50,}"/);
  assert.match(html, new RegExp(`<link rel="canonical" href="${DOMINIO}">`));
  assert.match(html, /<meta property="og:image" content="https:\/\/docesdajaci\.com\.br\/img\/marca\/og-v2\.jpg">/);
  // Tamanho e descrição da imagem, para o cartão aparecer na hora (desde a versão 1.3.0).
  assert.match(html, /<meta property="og:image:width" content="1200">/);
  assert.match(html, /<meta property="og:image:alt" content="[^"]{10,}">/);
  assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1">/);
});

test('index.html: dados estruturados (JSON-LD) são JSON válido', () => {
  const html = ler('index.html');
  const bloco = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(bloco, 'sem JSON-LD');
  const dados = JSON.parse(bloco[1]);
  assert.equal(dados.name, 'Doces da Jaci');
  assert.equal(dados.address.addressLocality, 'Mogi Mirim');
});

test('index.html: todos os links de WhatsApp vão para o número certo', () => {
  const html = ler('index.html');
  const links = [...html.matchAll(/href="(https:\/\/wa\.me\/[^"]*)"/g)].map(m => m[1]);
  assert.ok(links.length >= 9, `poucos links de WhatsApp: ${links.length}`);
  for (const l of links) {
    assert.ok(l === WHATSAPP || l.startsWith(WHATSAPP + '?text='), `link errado: ${l}`);
    assert.ok(!/\s/.test(l), `link com espaço: ${l}`);
  }
  for (const a of html.matchAll(/<a [^>]*href="https:\/\/wa\.me\/[^>]*>/g)) {
    assert.match(a[0], /target="_blank"/, `link do WhatsApp sem nova aba: ${a[0]}`);
    assert.match(a[0], /rel="noopener noreferrer"/, `link do WhatsApp sem rel="noopener noreferrer": ${a[0]}`);
  }
});

test('index.html: cada produto tem foto, nome, preço e botão de pedido', () => {
  const html = ler('index.html');
  const produtos = [...html.matchAll(/<li class="produto">([\s\S]*?)<\/li>/g)].map(m => m[1]);
  assert.equal(produtos.length, 8, 'esperados 8 produtos');
  for (const p of produtos) {
    assert.match(p, /<img /);
    assert.match(p, /<h3>[^<]+<span class="so-leitor">, [^<]*R\$&nbsp;\d+,\d{2}<\/span><\/h3>/);
    assert.match(p, /class="produto__preco" aria-hidden="true">[^<]*R\$&nbsp;\d+,\d{2}</);
    assert.match(p, /href="https:\/\/wa\.me\/5519999457219\?text=/);
  }
});

// Os cabeçalhos de segurança estão configurados no render.yaml.
test('render.yaml: cabeçalhos de segurança presentes', () => {
  const nomes = lerCabecalhos().filter(r => r.path === '/*').map(r => r.name);
  for (const n of ['Content-Security-Policy', 'Strict-Transport-Security', 'X-Content-Type-Options', 'X-Frame-Options', 'Referrer-Policy', 'Permissions-Policy']) {
    assert.ok(nomes.includes(n), `falta o cabeçalho ${n}`);
  }
  // Pego o valor da CSP.
  const csp = lerCabecalhos().find(r => r.name === 'Content-Security-Policy').value;
  // Por padrão tudo é bloqueado; só o que eu libero item a item é carregado (Revisão 06).
  assert.match(csp, /default-src 'none'/);
  // O CSS, as imagens e as fontes têm que estar liberados, senão o site quebra.
  assert.match(csp, /style-src 'self'/);
  // Imagens só do próprio site; imagens "data:" não são liberadas desde a versão 1.3.0, porque o site não usa.
  assert.match(csp, /img-src 'self';/);
  assert.match(csp, /font-src 'self'/);
  // Só scripts do próprio site, nunca código dentro da página, e envio só para a contagem da minha conta.
  assert.match(csp, /script-src 'self';/);
  assert.ok(!/unsafe-inline|unsafe-eval/.test(csp), 'a CSP não pode liberar código dentro da página');
  assert.match(csp, /connect-src https:\/\/docesdajaci\.goatcounter\.com;/);
  assert.match(csp, /frame-ancestors 'none'/);
});

test('css: fontes locais e sem endereços externos', () => {
  for (const f of ['css/estilo.css', 'css/fontes.css']) {
    assert.ok(!/https?:\/\//.test(ler(f).replace(/\/\*[\s\S]*?\*\//g, '')), `${f} usa endereço externo`);
  }
  for (const m of ler('css/fontes.css').matchAll(/url\(([^)]+)\)/g)) {
    assert.ok(fs.existsSync(path.join(PUB, 'css', m[1])), `fonte ausente: ${m[1]}`);
  }
});

test('robots.txt e sitemap.xml apontam para o domínio', () => {
  assert.match(ler('robots.txt'), /Sitemap: https:\/\/docesdajaci\.com\.br\/sitemap\.xml/);
  assert.match(ler('sitemap.xml'), /<loc>https:\/\/docesdajaci\.com\.br\/<\/loc>/);
});

test('nenhum segredo nem .env no projeto publicado', () => {
  const todos = fs.readdirSync(PUB, { recursive: true });
  assert.ok(!todos.some(f => /(^|\/)\.env/.test(f)), 'há .env dentro de dist/');
  assert.ok(!fs.existsSync(path.join(PUB, 'dados')), 'a pasta dados/ não deveria ir para dist/');
  assert.ok(!fs.existsSync(path.join(PUB, 'css', 'base.css')), 'as partes do CSS não deveriam ir para dist/');
});

test('css: imagens com width/height no HTML mantêm a proporção (height: auto)', () => {
  assert.match(ler('css/estilo.css'), /img \{[^}]*height: auto;/);
});

// Tema sempre claro (Revisão 11): em alguns celulares o navegador escurecia a página sozinho
// e o fundo ficava marrom escuro. Eu confiro que a recusa ao modo escuro automático continua no lugar.
test('tema claro: color-scheme "only light" nas páginas e no :root do CSS', () => {
  for (const pagina of PAGINAS) {
    assert.match(ler(pagina), /<meta name="color-scheme" content="only light">/, `${pagina} sem color-scheme`);
  }
  assert.match(ler('css/estilo.css'), /:root \{[^}]*color-scheme: only light;/);
});

// ---------------------------------------------------------------------------
// Testes da construção (scripts/construir.js), desde a versão 1.3.0
// ---------------------------------------------------------------------------

const { codificar, preco, escapar, lerCardapio } = require('../../scripts/construir');

test('construção: dist/ sem comentários no HTML, no CSS e no SVG', () => {
  for (const f of ['index.html', '404.html', 'privacidade.html', 'sitemap.xml', 'img/icones-v2.svg']) assert.ok(!ler(f).includes('<!--'), `${f} ainda tem comentário`);
  for (const f of ['css/estilo.css', 'css/fontes.css']) assert.ok(!ler(f).includes('/*'), `${f} ainda tem comentário`);
  assert.ok(!ler('index.html').includes('@cardapio') && !ler('index.html').includes('@categorias'), 'marca do cardápio não foi trocada');
  assert.ok(!ler('css/estilo.css').includes('@import'), 'o estilo.css publicado ainda tem @import');
});

// A mensagem do WhatsApp é codificada igual ao que eu escrevia à mão antes.
test('construção: mensagem do WhatsApp e preço no formato certo', () => {
  assert.equal(codificar('Olá! Quero pedir: Bolo de fubá. Versão: '), 'Ol%C3%A1%21%20Quero%20pedir%3A%20Bolo%20de%20fub%C3%A1.%20Vers%C3%A3o%3A%20');
  assert.equal(preco(25), 'R$&nbsp;25,00');
  assert.equal(preco(12.5), 'R$&nbsp;12,50');
  // Nenhum preço com o espaço fixo estragado (ex.: "RR$ nbsp;50,00").
  assert.ok(!/[^&]nbsp;|RR\$/.test(ler('index.html')), 'preço com &nbsp; estragado');
  // Texto do cardápio nunca vira código na página.
  assert.equal(escapar('<b>"x" & y</b>'), '&lt;b&gt;&quot;x&quot; &amp; y&lt;/b&gt;');
});

test('construção: atalhos e seções batem com o cardapio.json', () => {
  const html = ler('index.html');
  for (const c of lerCardapio().categorias) {
    assert.ok(html.includes(`<a href="#${c.id}">`), `falta o atalho de ${c.id}`);
    assert.match(html, new RegExp(`href="#${c.id}">[^<]+<span class="contador">${c.produtos.length}</span>`), `contador errado em ${c.id}`);
    assert.ok(html.includes(`<section id="${c.id}" class="categoria"`), `falta a seção de ${c.id}`);
  }
});

test('construção: sitemap com a data do dia', () => {
  assert.match(ler('sitemap.xml'), /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
});

test('cardapio.json: válido e completo', () => {
  const c = lerCardapio();
  assert.equal(c.whatsapp, '5519999457219');
  assert.ok(fs.existsSync(path.join(SRC, 'dados', 'cardapio.json')));
});

// Acessibilidade: o botão do topo tem nome no celular (o CSS só pode esconder o número, nunca o so-leitor).
test('acessibilidade: o celular não esconde o texto do leitor de tela no botão do topo', () => {
  const css = ler('css/estilo.css');
  assert.ok(!/\.topo \.btn span \{ ?display: none/.test(css), 'a regra esconde todos os span do botão do topo');
  assert.match(css, /\.topo \.btn span:not\(\.so-leitor\) \{ ?display: none/);
});

// Cada endereço antigo de imagem redireciona para um arquivo que existe.
test('render.yaml: redirecionamentos das imagens antigas', () => {
  const yaml = fs.readFileSync(path.join(__dirname, '..', '..', 'render.yaml'), 'utf8');
  const rotas = [...yaml.matchAll(/- type: redirect\s+source: (\S+)\s+destination: (\S+)/g)];
  assert.equal(rotas.length, 14);
  for (const [, origem, destino] of rotas) {
    assert.ok(!fs.existsSync(path.join(PUB, origem)), `${origem} ainda existe e o redirecionamento não valeria`);
    assert.ok(fs.existsSync(path.join(PUB, destino)), `${origem} redireciona para ${destino}, que não existe`);
  }
});

// Contador: o arquivo é o original do GoatCounter (SHA-384 conferido) e cada botão do WhatsApp tem um nome próprio no painel.
test('contador: script original e um nome de clique por botão do WhatsApp', () => {
  const js = ler('js/goatcounter-v5.js');
  const original = js.split('\n').slice(8).join('\n');
  const hash = require('crypto').createHash('sha384').update(original).digest('base64');
  assert.equal(hash, 'atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ', 'o goatcounter-v5.js foi alterado');
  const links = [...ler('index.html').matchAll(/<a\b[^>]*href="https:\/\/wa\.me\/[^"]*"[^>]*>/g)].map(m => m[0]);
  const nomes = links.map(l => (l.match(/data-goatcounter-click="([a-z0-9-]+)"/) || [])[1]);
  assert.ok(nomes.every(Boolean), 'há link do WhatsApp sem data-goatcounter-click');
  assert.equal(new Set(nomes).size, nomes.length, 'nome de clique repetido');
  assert.equal(nomes.length, 12);
  assert.ok(nomes.includes('whatsapp-bolo-de-fuba') && nomes.includes('whatsapp-bolo-mousse-de-limao'));
});

// Instagram: link no rodapé, em nova aba, sem passar a página de origem, e contado no painel.
test('instagram: link no rodapé contado pelo contador', () => {
  const link = ler('index.html').match(/<a\b[^>]*href="https:\/\/www\.instagram\.com\/bolosedocesdajaci"[^>]*>/);
  assert.ok(link, 'falta o link do Instagram');
  assert.match(link[0], /data-goatcounter-click="instagram-rodape"/);
  assert.match(link[0], /target="_blank"/);
  assert.match(link[0], /rel="noopener noreferrer"/);
});

// Rodapé: e-mail com nome no contador; Facebook e TikTok sem link e com "Em breve".
test('rodapé: e-mail, Facebook e TikTok', () => {
  const html = ler('index.html');
  assert.match(html, /<a href="mailto:bolosedocesdajaci@gmail\.com" data-goatcounter-click="email-rodape"[^>]*aria-label="E-mail bolosedocesdajaci@gmail\.com">/);
  for (const rede of ['Facebook', 'TikTok']) {
    assert.match(html, new RegExp(`<span class="so-leitor">${rede}: </span>Em breve`), `${rede} sem "Em breve"`);
  }
  assert.ok(!/facebook\.com|tiktok\.com/.test(html), 'Facebook e TikTok ainda não têm link');
});

// Informações do pedido: entrega, retirada e pagamento, na seção "Como pedir".
test('como pedir: informações de entrega, retirada, horário e pagamento', () => {
  const html = ler('index.html');
  assert.match(html, /<dt>Entrega ou retirada<\/dt>/);
  assert.match(html, /Jd\. Silvania/);
  assert.match(html, /Mogi Mirim e Mogi Guaçu/);
  assert.match(html, /Taxa de entrega: a consultar pelo WhatsApp, informada antes de fechar o pedido\./);
  assert.match(html, /<dt>Horário de atendimento<\/dt>\s*<dd>Todos os dias, das 8h às 18h\.<\/dd>/);
  assert.match(html, /<dt>Pagamento<\/dt>\s*<dd>Dinheiro, Pix ou cartão\.<\/dd>/);
});

// Aviso de privacidade: existe, está no rodapé e no sitemap.
test('privacidade: aviso publicado e ligado ao rodapé', () => {
  assert.match(ler('index.html'), /<a href="privacidade\.html">Aviso de privacidade<\/a>/);
  assert.match(ler('privacidade.html'), /<h1>Aviso de privacidade<\/h1>/);
  assert.match(ler('sitemap.xml'), /docesdajaci\.com\.br\/privacidade\.html/);
});

// O render.yaml guarda /img/* por 7 dias no navegador. Se o arquivo de ícones mudar sem trocar
// de nome, quem já visitou o site continua com o antigo e o ícone novo some (aconteceu com o
// do Instagram na versão 1.5.0). Por isso eu travo o conteúdo: mudou, troco o nome (icones-v3.svg)
// em todos os lugares e atualizo o valor abaixo.
test('ícones: todo ícone usado existe e o arquivo não muda sem trocar de nome', () => {
  const html = ler('index.html');
  for (const [, arquivo, id] of html.matchAll(/<use href="(img\/[^"#]+)#([^"]+)"/g)) {
    assert.ok(ler(arquivo).includes(`id="${id}"`), `${arquivo} não tem o ícone ${id}`);
  }
  const hash = require('crypto').createHash('sha256').update(ler('img/icones-v2.svg')).digest('hex');
  assert.equal(hash, '16a1833ca3646522fdbe24db40bf4a09f4ad5303156846117c9bcc2cfd5b99c6',
    'img/icones-v2.svg mudou: troque o nome do arquivo (cache de 7 dias) e atualize este valor');
});
