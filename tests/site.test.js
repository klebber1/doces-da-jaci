// ============================================================================
// tests/site.test.js
// Meus testes automáticos do site (npm test).
// Não usam nenhuma dependência: só o node:test, que já vem no Node 22.
// O Render roda estes testes no build: se algum falhar, o site não é publicado
// e a versão anterior continua no ar.
// ============================================================================

// Função que cria cada teste.
const test = require('node:test');
// Funções de conferência (versão "strict": compara tipo e valor).
const assert = require('node:assert/strict');
// Módulo do Node para ler arquivos.
const fs = require('fs');
// Módulo do Node para montar caminhos.
const path = require('path');
// Minha função que lê os cabeçalhos do render.yaml.
const { lerCabecalhos } = require('../scripts/cabecalhos');

// Pasta publicada (public/), uma pasta acima desta.
const PUB = path.join(__dirname, '..', 'public');
// Atalho: lê um arquivo de public/ como texto.
const ler = f => fs.readFileSync(path.join(PUB, f), 'utf8');
// Páginas HTML que eu confiro.
const PAGINAS = ['index.html', '404.html'];
// Endereço do WhatsApp da confeitaria (19) 99945-7219, no formato internacional.
const WHATSAPP = 'https://wa.me/5519999457219';
// Endereço oficial do site.
const DOMINIO = 'https://docesdajaci.com.br/';

// Teste 1: os arquivos que o site precisa existem.
test('arquivos obrigatórios existem', () => {
  // Para cada arquivo da lista...
  for (const f of ['index.html', '404.html', 'robots.txt', 'sitemap.xml', 'css/estilo.css', 'css/fontes.css', 'img/og.jpg', 'img/favicon.png']) {
    // ...confiro se ele está em public/; se não estiver, mostro qual falta.
    assert.ok(fs.existsSync(path.join(PUB, f)), `falta public/${f}`);
  }
});

// Os testes abaixo rodam uma vez para cada página (index.html e 404.html).
for (const pagina of PAGINAS) {
  // Leio o HTML da página uma vez.
  const html = ler(pagina);

  // Todo arquivo citado na página (foto, estilo, ícone) existe de verdade.
  test(`${pagina}: todo arquivo citado existe`, () => {
    // Pego todos os valores de src e href (menos os que começam com #)...
    const refs = [...html.matchAll(/(?:src|href)="([^"#]+)"/g)].map(m => m[1])
      // ...e ignoro links para fora do site, e-mail e telefone.
      .filter(u => !/^(https?:|mailto:|tel:)/.test(u));
    // Para cada arquivo citado...
    for (const r of refs) {
      // ...monto o caminho dentro de public/ (tiro a barra do começo, se houver)...
      const alvo = path.join(PUB, r.replace(/^\//, ''));
      // ...e confiro que ele existe (o "/" sozinho é a página inicial, que sempre existe).
      assert.ok(r === '/' || fs.existsSync(alvo), `${pagina} cita ${r}, que não existe`);
    }
  });

  // Sem estilo escrito dentro do HTML, porque a minha CSP bloquearia.
  test(`${pagina}: sem <style> nem style="..." (exigência da CSP)`, () => {
    // Não pode haver etiqueta <style>.
    assert.ok(!/<style[\s>]/i.test(html), 'há <style> no HTML');
    // Não pode haver atributo style="..." em nenhuma etiqueta.
    assert.ok(!/\sstyle="/i.test(html), 'há atributo style="..."');
  });

  // Sem JavaScript, porque a minha CSP usa script-src 'none'.
  test(`${pagina}: sem JavaScript (a CSP usa script-src 'none')`, () => {
    // Pego todas as etiquetas <script>.
    const scripts = [...html.matchAll(/<script([^>]*)>/gi)];
    // A única permitida é a de dados para o Google (JSON-LD), que não executa nada.
    for (const s of scripts) assert.match(s[1], /type="application\/ld\+json"/, 'há <script> que executa código');
    // Também não pode haver atributos de evento, como onclick ou onload.
    assert.ok(!/\son[a-z]+="/i.test(html), 'há atributo onclick/onload etc.');
  });

  // Toda imagem tem descrição (acessibilidade) e tamanho (evita a página "pular" ao carregar).
  test(`${pagina}: toda imagem tem alt, largura e altura`, () => {
    // Para cada etiqueta <img>...
    for (const m of html.matchAll(/<img\b[^>]*>/g)) {
      // ...confiro o texto alternativo...
      assert.match(m[0], /\salt="/, `imagem sem alt: ${m[0]}`);
      // ...a largura...
      assert.match(m[0], /\swidth="\d+"/, `imagem sem width: ${m[0]}`);
      // ...e a altura.
      assert.match(m[0], /\sheight="\d+"/, `imagem sem height: ${m[0]}`);
    }
  });

  // Nada é carregado de outro site (fontes, imagens e estilos são todos locais).
  test(`${pagina}: nada carregado de outro site`, () => {
    // Pego endereços completos (http/https) em link, script e img...
    const externos = [...html.matchAll(/<(?:link|script|img)\b[^>]*(?:src|href)="(https?:[^"]+)"/g)]
      // ...e descarto os do meu próprio domínio (canonical, por exemplo).
      .map(m => m[1]).filter(u => !u.startsWith(DOMINIO));
    // A lista do que sobrou tem que estar vazia.
    assert.deepEqual(externos, [], 'recurso externo encontrado');
  });
}

// Informações para o navegador, o Google e a prévia de links no WhatsApp.
test('index.html: idioma, título, descrição, canonical e Open Graph', () => {
  // Leio a página inicial.
  const html = ler('index.html');
  // Idioma português do Brasil.
  assert.match(html, /<html lang="pt-BR">/);
  // Título com pelo menos 10 letras.
  assert.match(html, /<title>[^<]{10,}<\/title>/);
  // Descrição com pelo menos 50 letras (aparece no Google).
  assert.match(html, /<meta name="description" content="[^"]{50,}"/);
  // Endereço oficial da página (canonical).
  assert.match(html, new RegExp(`<link rel="canonical" href="${DOMINIO}">`));
  // Imagem de compartilhamento (prévia do link no WhatsApp e nas redes).
  assert.match(html, /<meta property="og:image" content="https:\/\/docesdajaci\.com\.br\/img\/og\.jpg">/);
  // Ajuste para celular.
  assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1">/);
});

// Os dados estruturados para o Google precisam ser um JSON válido.
test('index.html: dados estruturados (JSON-LD) são JSON válido', () => {
  // Leio a página inicial.
  const html = ler('index.html');
  // Procuro o bloco JSON-LD.
  const bloco = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  // O bloco tem que existir.
  assert.ok(bloco, 'sem JSON-LD');
  // Se o JSON estiver quebrado, esta linha dá erro e o teste falha.
  const dados = JSON.parse(bloco[1]);
  // O nome da empresa está certo.
  assert.equal(dados.name, 'Doces da Jaci');
  // A cidade está certa.
  assert.equal(dados.address.addressLocality, 'Mogi Mirim');
});

// Todos os botões de pedido levam para o WhatsApp certo.
test('index.html: todos os links de WhatsApp vão para o número certo', () => {
  // Leio a página inicial.
  const html = ler('index.html');
  // Pego todos os links que começam com wa.me.
  const links = [...html.matchAll(/href="(https:\/\/wa\.me\/[^"]*)"/g)].map(m => m[1]);
  // São pelo menos 9: 5 de produtos e 4 gerais.
  assert.ok(links.length >= 9, `poucos links de WhatsApp: ${links.length}`);
  // Para cada link...
  for (const l of links) {
    // ...o número tem que ser o da confeitaria (sozinho ou com mensagem pronta)...
    assert.ok(l === WHATSAPP || l.startsWith(WHATSAPP + '?text='), `link errado: ${l}`);
    // ...e não pode ter espaço (a mensagem tem que estar codificada).
    assert.ok(!/\s/.test(l), `link com espaço: ${l}`);
  }
  // No computador, o WhatsApp abre em outra aba, sem tirar o cliente do site.
  for (const a of html.matchAll(/<a [^>]*href="https:\/\/wa\.me\/[^>]*>/g)) {
    // Cada link abre em nova aba...
    assert.match(a[0], /target="_blank"/, `link do WhatsApp sem nova aba: ${a[0]}`);
    // ...e sem dar à nova aba acesso à minha página nem informar de onde veio.
    assert.match(a[0], /rel="noopener noreferrer"/, `link do WhatsApp sem rel="noopener noreferrer": ${a[0]}`);
  }
});

// Cada produto do cardápio está completo.
test('index.html: cada produto tem foto, nome, preço e botão de pedido', () => {
  // Leio a página inicial.
  const html = ler('index.html');
  // Pego o conteúdo de cada cartão de produto.
  const produtos = [...html.matchAll(/<li class="produto">([\s\S]*?)<\/li>/g)].map(m => m[1]);
  // Hoje são 5 produtos. Quando eu acrescentar ou tirar um, mudo este número.
  assert.equal(produtos.length, 5, 'esperados 5 produtos');
  // Para cada produto...
  for (const p of produtos) {
    // ...tem foto...
    assert.match(p, /<img /);
    // ...tem nome...
    assert.match(p, /<h3>[^<]+<\/h3>/);
    // ...tem preço no formato R$ 00,00...
    assert.match(p, /class="produto__preco">[^<]*R\$&nbsp;\d+,\d{2}/);
    // ...e tem botão de pedido com mensagem pronta.
    assert.match(p, /href="https:\/\/wa\.me\/5519999457219\?text=/);
  }
});

// Os cabeçalhos de segurança estão configurados no render.yaml.
test('render.yaml: cabeçalhos de segurança presentes', () => {
  // Pego os nomes dos cabeçalhos que valem para todas as páginas.
  const nomes = lerCabecalhos().filter(r => r.path === '/*').map(r => r.name);
  // Cada um destes tem que estar presente.
  for (const n of ['Content-Security-Policy', 'Strict-Transport-Security', 'X-Content-Type-Options', 'X-Frame-Options', 'Referrer-Policy', 'Permissions-Policy']) {
    assert.ok(nomes.includes(n), `falta o cabeçalho ${n}`);
  }
  // Pego o valor da CSP.
  const csp = lerCabecalhos().find(r => r.name === 'Content-Security-Policy').value;
  // Por padrão tudo é bloqueado; só o que eu libero item a item é carregado (Revisão 06).
  assert.match(csp, /default-src 'none'/);
  // O CSS, as imagens e as fontes têm que estar liberados, senão o site quebra.
  assert.match(csp, /style-src 'self'/);
  assert.match(csp, /img-src 'self'/);
  assert.match(csp, /font-src 'self'/);
  // Nenhum script.
  assert.match(csp, /script-src 'none'/);
  // Ninguém pode colocar o site dentro de outro.
  assert.match(csp, /frame-ancestors 'none'/);
});

// Os estilos não chamam nada de fora e as fontes existem.
test('css: fontes locais e sem endereços externos', () => {
  // Nos dois arquivos de estilo...
  for (const f of ['css/estilo.css', 'css/fontes.css']) {
    // ...tiro os comentários e confiro que não sobrou nenhum endereço http/https.
    assert.ok(!/https?:\/\//.test(ler(f).replace(/\/\*[\s\S]*?\*\//g, '')), `${f} usa endereço externo`);
  }
  // Cada arquivo de fonte citado no fontes.css existe na pasta.
  for (const m of ler('css/fontes.css').matchAll(/url\(([^)]+)\)/g)) {
    assert.ok(fs.existsSync(path.join(PUB, 'css', m[1])), `fonte ausente: ${m[1]}`);
  }
});

// Os arquivos para o Google apontam para o domínio certo.
test('robots.txt e sitemap.xml apontam para o domínio', () => {
  // O robots.txt informa onde está o sitemap.
  assert.match(ler('robots.txt'), /Sitemap: https:\/\/docesdajaci\.com\.br\/sitemap\.xml/);
  // O sitemap lista a página inicial no domínio oficial.
  assert.match(ler('sitemap.xml'), /<loc>https:\/\/docesdajaci\.com\.br\/<\/loc>/);
});

// Nenhum arquivo secreto vai para a internet por engano.
test('nenhum segredo nem .env no projeto publicado', () => {
  // Listo todos os arquivos de public/, inclusive subpastas.
  const todos = fs.readdirSync(PUB, { recursive: true });
  // Nenhum pode se chamar .env (nem começar com .env).
  assert.ok(!todos.some(f => /(^|\/)\.env/.test(f)), 'há .env dentro de public/');
});

// Proteção contra um erro que já aconteceu: foto esticada por causa da altura escrita no HTML.
test('css: imagens com width/height no HTML mantêm a proporção (height: auto)', () => {
  // A regra das imagens no estilo.css precisa ter height: auto.
  assert.match(ler('css/estilo.css'), /img \{[^}]*height: auto;/);
});

// Tema sempre claro (Revisão 11): em alguns celulares o navegador escurecia a página sozinho
// e o fundo ficava marrom escuro. Eu confiro que a recusa ao modo escuro automático continua no lugar.
test('tema claro: color-scheme "only light" nas páginas e no :root do CSS', () => {
  // Em cada página HTML...
  for (const pagina of PAGINAS) {
    // ...a <meta name="color-scheme"> precisa existir com o valor "only light".
    assert.match(ler(pagina), /<meta name="color-scheme" content="only light">/, `${pagina} sem color-scheme`);
  }
  // No estilo.css, o bloco :root precisa ter color-scheme: only light.
  assert.match(ler('css/estilo.css'), /:root \{[^}]*color-scheme: only light;/);
});

// Carrossel das encomendas de Natal (Revisão 13): três imagens que deslizam a cada 1 segundo, só com CSS.
// Eu confiro que as três imagens continuam no cartão e que o CSS mantém a animação e a parada para "reduzir movimento".
test('carrossel das travessas: três imagens, animação de deslizar e parada para reduzir movimento', () => {
  // Leio a página e o estilo.
  const html = ler('index.html');
  const css = ler('css/estilo.css');
  // O cartão precisa ter a classe "carrossel".
  assert.match(html, /class="produto__foto carrossel"/);
  // Conto as imagens do carrossel: precisam ser exatamente três (uva, morango e limão).
  const fotos = [...html.matchAll(/<img class="carrossel__foto" src="img\/([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(fotos, ['travessa-uva.webp', 'travessa-morango.webp', 'torta-limao.webp']);
  // A animação "carrossel" precisa existir e mover a imagem para o lado (translateX).
  assert.match(css, /@keyframes carrossel \{[^@]*translateX\(-100%\)/);
  // Cada imagem dura 3 segundos no ciclo (1 segundo de cada imagem, três imagens).
  assert.match(css, /animation: carrossel 3s/);
  // Para quem pede "reduzir movimento", todas as animações continuam desligadas.
  assert.match(css, /@media \(prefers-reduced-motion: reduce\) \{[^@]*animation: none !important;/);
});
