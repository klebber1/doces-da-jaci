// Testes num navegador de verdade (Playwright + axe-core), só no meu computador:
// tela sem rolagem lateral em celulares e monitores, logo e foto no celular
// deitado, acessibilidade (WCAG A/AA), fotos, links, CSP e teclado.
// Uma vez: cd tests/navegador && npm install && npx playwright install chromium
// Depois, na raiz: npm run teste:navegador
// O nome não termina em .test.js de propósito, para o Render nunca rodá-lo.

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const path = require('node:path');
const { chromium } = require('playwright');
const fs = require('node:fs');
// Código do axe-core, que eu coloco dentro da página para ela se auto-avaliar.
// Eu rodo esse código pelo próprio Playwright (pagina.evaluate), que fala direto
// com o navegador e não passa pela CSP. Uma tag <script> comum seria bloqueada
// pela CSP do site (script-src 'none'), e é isso mesmo que eu quero no site.
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

// Porta só destes testes, para não brigar com um "npm start" que esteja aberto.
const PORTA = 3107;
const BASE = `http://localhost:${PORTA}`;

const TELAS = [
  { nome: 'celular pequeno em pé', largura: 320, altura: 568, celular: true },
  { nome: 'celular em pé', largura: 390, altura: 844, celular: true },
  { nome: 'iPhone deitado', largura: 844, altura: 390, celular: true },
  { nome: 'Android deitado', largura: 740, altura: 360, celular: true },
  { nome: 'notebook', largura: 1280, altura: 800, celular: false },
  { nome: 'monitor grande', largura: 2560, altura: 1440, celular: false },
];

let servidor;
let navegador;

before(async () => {
  servidor = spawn(process.execPath, [path.join(__dirname, '..', '..', 'scripts', 'servidor.js')], {
    env: { ...process.env, PORTA: String(PORTA) },
    stdio: ['ignore', 'pipe', 'inherit'],
  });
  // Espero o servidor escrever "Site em" no terminal, sinal de que já está ouvindo.
  await new Promise((pronto, falhou) => {
    servidor.stdout.on('data', d => { if (String(d).includes('Site em')) pronto(); });
    servidor.on('exit', c => falhou(new Error(`o servidor parou (código ${c})`)));
  });
  navegador = await chromium.launch();
});

after(async () => {
  if (navegador) await navegador.close();
  if (servidor) servidor.kill();
});

// Atalho: abre uma página num tamanho de tela e devolve a página e a lista de
// mensagens de erro do console (é lá que aparecem os bloqueios da CSP).
async function abrir(tela, endereco = '/') {
  const contexto = await navegador.newContext({
    viewport: { width: tela.largura, height: tela.altura },
    isMobile: tela.celular, hasTouch: tela.celular, deviceScaleFactor: tela.celular ? 2 : 1,
  });
  const pagina = await contexto.newPage();
  const erros = [];
  pagina.on('console', m => { if (m.type() === 'error') erros.push(m.text()); });
  pagina.on('pageerror', e => erros.push(String(e)));
  await pagina.goto(BASE + endereco, { waitUntil: 'networkidle' });
  return { pagina, erros, contexto };
}

for (const tela of TELAS) {
  test(`${tela.nome} (${tela.largura}x${tela.altura})`, async () => {
    const { pagina, erros, contexto } = await abrir(tela);
    try {
      const largura = await pagina.evaluate(() => document.documentElement.scrollWidth);
      assert.ok(largura <= tela.largura, `a página tem ${largura}px de largura numa tela de ${tela.largura}px`);

      const quebradas = await pagina.evaluate(() =>
        [...document.images].filter(i => !i.complete || i.naturalWidth === 0).map(i => i.currentSrc || i.src));
      assert.deepEqual(quebradas, [], 'fotos que não carregaram');

      // 3. O navegador não reclamou de nada (CSP, arquivo faltando, script).
      assert.deepEqual(erros, [], 'erros no console');

      if (tela.altura <= 500) {
        const alturaLogo = await pagina.evaluate(() => document.querySelector('.topo img').getBoundingClientRect().height);
        assert.ok(alturaLogo <= 80, `logo com ${alturaLogo}px de altura no celular deitado`);
        const alturaFoto = await pagina.evaluate(() => document.querySelector('.palco').getBoundingClientRect().height);
        assert.ok(alturaFoto <= tela.altura, `foto do destaque com ${alturaFoto}px numa tela de ${tela.altura}px`);
      }

      const nomeBotao = await pagina.evaluate(() => document.querySelector('.topo .btn').innerText.trim()
        || [...document.querySelectorAll('.topo .btn .so-leitor')].map(s => s.textContent).join(''));
      assert.match(nomeBotao, /WhatsApp/, 'o botão do topo ficou sem nome');

      // 6. Acessibilidade automática (regras WCAG 2.0, 2.1 e 2.2 níveis A e AA).
      await pagina.evaluate(AXE);
      const resultado = await pagina.evaluate(() => window.axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
      }));
      const problemas = resultado.violations.map(v => `${v.id}: ${v.nodes[0].target.join(' ')}`);
      assert.deepEqual(problemas, [], 'problemas de acessibilidade');
    } finally {
      await contexto.close();
    }
  });
}

test('teclado: pular para o cardápio', async () => {
  const { pagina, contexto } = await abrir(TELAS[1]);
  try {
    await pagina.keyboard.press('Tab');
    const focado = await pagina.evaluate(() => document.activeElement.textContent.trim());
    assert.equal(focado, 'Pular para o cardápio');
    const visivel = await pagina.evaluate(() => document.activeElement.getBoundingClientRect().top >= 0);
    assert.ok(visivel, 'o link de pular não aparece quando recebe o foco');
    await pagina.keyboard.press('Enter');
    assert.match(pagina.url(), /#cardapio$/);
  } finally {
    await contexto.close();
  }
});

test('links: âncoras e endereços internos', async () => {
  const { pagina, contexto } = await abrir(TELAS[4]);
  try {
    const ancoras = await pagina.evaluate(() => [...document.querySelectorAll('a[href^="#"]')]
      .map(a => a.getAttribute('href').slice(1)).filter(id => !document.getElementById(id)));
    assert.deepEqual(ancoras, [], 'âncoras sem destino');
    const enderecos = await pagina.evaluate(() => [...document.querySelectorAll('link[href], a[href^="/"]')]
      .map(e => new URL(e.getAttribute('href'), location.href)).filter(u => u.origin === location.origin).map(u => u.pathname));
    for (const e of new Set(enderecos)) {
      const resposta = await pagina.request.get(BASE + e);
      assert.equal(resposta.status(), 200, `${e} respondeu ${resposta.status()}`);
    }
    const whats = await pagina.evaluate(() => [...document.querySelectorAll('a[href*="wa.me"]')]
      .map(a => ({ href: a.href, alvo: a.target, rel: a.rel })));
    assert.ok(whats.length >= 10, `só ${whats.length} links de WhatsApp`);
    for (const w of whats) {
      assert.match(w.href, /^https:\/\/wa\.me\/5519999457219(\?text=|$)/);
      assert.equal(w.alvo, '_blank');
      assert.match(w.rel, /noopener/);
    }
  } finally {
    await contexto.close();
  }
});

test('página 404', async () => {
  const { pagina, erros, contexto } = await abrir(TELAS[1], '/pagina-que-nao-existe');
  try {
    assert.deepEqual(erros.filter(e => !e.includes('404')), [], 'erros no console');
    await pagina.evaluate(AXE);
    const resultado = await pagina.evaluate(() => window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } }));
    assert.deepEqual(resultado.violations.map(v => v.id), [], 'problemas de acessibilidade na 404');
  } finally {
    await contexto.close();
  }
});
