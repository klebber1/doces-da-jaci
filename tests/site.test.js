// ============================================================================
// Testes do site (npm test). Sem dependências: usa o node:test do Node 22.
// O Render roda estes testes no build: se algum falhar, o site não é publicado.
// ============================================================================
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { lerCabecalhos } = require('../scripts/cabecalhos');

const PUB = path.join(__dirname, '..', 'public');
const ler = f => fs.readFileSync(path.join(PUB, f), 'utf8');
const PAGINAS = ['index.html', '404.html'];
const WHATSAPP = 'https://wa.me/5519999457219';
const DOMINIO = 'https://docesdajaci.com.br/';

test('arquivos obrigatórios existem', () => {
  for (const f of ['index.html', '404.html', 'robots.txt', 'sitemap.xml', 'css/estilo.css', 'css/fontes.css', 'img/og.jpg', 'img/favicon.png']) {
    assert.ok(fs.existsSync(path.join(PUB, f)), `falta public/${f}`);
  }
});

for (const pagina of PAGINAS) {
  const html = ler(pagina);

  test(`${pagina}: todo arquivo citado existe`, () => {
    const refs = [...html.matchAll(/(?:src|href)="([^"#]+)"/g)].map(m => m[1])
      .filter(u => !/^(https?:|mailto:|tel:)/.test(u));
    for (const r of refs) {
      const alvo = path.join(PUB, r.replace(/^\//, ''));
      assert.ok(r === '/' || fs.existsSync(alvo), `${pagina} cita ${r}, que não existe`);
    }
  });

  test(`${pagina}: sem <style> nem style="..." (exigência da CSP)`, () => {
    assert.ok(!/<style[\s>]/i.test(html), 'há <style> no HTML');
    assert.ok(!/\sstyle="/i.test(html), 'há atributo style="..."');
  });

  test(`${pagina}: sem JavaScript (a CSP usa script-src 'none')`, () => {
    const scripts = [...html.matchAll(/<script([^>]*)>/gi)];
    for (const s of scripts) assert.match(s[1], /type="application\/ld\+json"/, 'há <script> que executa código');
    assert.ok(!/\son[a-z]+="/i.test(html), 'há atributo onclick/onload etc.');
  });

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
  assert.match(html, /<meta property="og:image" content="https:\/\/docesdajaci\.com\.br\/img\/og\.jpg">/);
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
});

test('index.html: cada produto tem foto, nome, preço e botão de pedido', () => {
  const html = ler('index.html');
  const produtos = [...html.matchAll(/<li class="produto">([\s\S]*?)<\/li>/g)].map(m => m[1]);
  assert.equal(produtos.length, 5, 'esperados 5 produtos');
  for (const p of produtos) {
    assert.match(p, /<img /);
    assert.match(p, /<h3>[^<]+<\/h3>/);
    assert.match(p, /class="produto__preco">[^<]*R\$&nbsp;\d+,\d{2}/);
    assert.match(p, /href="https:\/\/wa\.me\/5519999457219\?text=/);
  }
});

test('render.yaml: cabeçalhos de segurança presentes', () => {
  const nomes = lerCabecalhos().filter(r => r.path === '/*').map(r => r.name);
  for (const n of ['Content-Security-Policy', 'Strict-Transport-Security', 'X-Content-Type-Options', 'X-Frame-Options', 'Referrer-Policy', 'Permissions-Policy']) {
    assert.ok(nomes.includes(n), `falta o cabeçalho ${n}`);
  }
  const csp = lerCabecalhos().find(r => r.name === 'Content-Security-Policy').value;
  assert.match(csp, /default-src 'self'/);
  assert.match(csp, /script-src 'none'/);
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
  assert.ok(!todos.some(f => /(^|\/)\.env/.test(f)), 'há .env dentro de public/');
});

test('css: imagens com width/height no HTML mantêm a proporção (height: auto)', () => {
  assert.match(ler('css/estilo.css'), /img \{[^}]*height: auto;/);
});
