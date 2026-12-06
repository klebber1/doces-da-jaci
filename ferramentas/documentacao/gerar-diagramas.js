// ============================================================================
// ferramentas/documentacao/gerar-diagramas.js
// Eu uso este programa para transformar cada diagrama escrito em Mermaid
// (docs/diagramas/fontes/*.mmd) em SVG (docs/diagramas/svg/) e PNG
// (docs/diagramas/png/), com as cores da Doces da Jaci.
// Como usar (dentro desta pasta): npm install, depois npm run diagramas
// ============================================================================

// Playwright: abre um navegador Chromium sem janela para desenhar os diagramas.
const { chromium } = require('playwright');
// Módulo do Node para ler e gravar arquivos.
const fs = require('fs');
// Módulo do Node para montar caminhos.
const path = require('path');
// Minhas cores e fonte dos diagramas.
const tema = require('./tema-mermaid');

// Pasta dos diagramas: duas pastas acima desta, em docs/diagramas.
const BASE = path.join(__dirname, '..', '..', 'docs', 'diagramas');
// Onde ficam os arquivos .mmd que eu escrevo.
const FONTES = path.join(BASE, 'fontes');
// Onde eu gravo os SVG.
const SVG = path.join(BASE, 'svg');
// Onde eu gravo os PNG.
const PNG = path.join(BASE, 'png');
// Caminho do arquivo do Mermaid que roda dentro do navegador.
const MERMAID = require.resolve('mermaid/dist/mermaid.min.js');

// Função principal (async porque o navegador trabalha de forma assíncrona).
async function main() {
  // Crio as pastas de saída, se ainda não existirem.
  for (const p of [SVG, PNG]) fs.mkdirSync(p, { recursive: true });
  // Pego todos os arquivos .mmd, em ordem alfabética (01, 03, 05...).
  const arquivos = fs.readdirSync(FONTES).filter(f => f.endsWith('.mmd')).sort();
  // Abro o Chromium sem janela.
  const navegador = await chromium.launch();
  // Abro uma aba larga (para os diagramas não serem encolhidos) e com escala 2, para o PNG sair nítido.
  const aba = await navegador.newPage({ viewport: { width: 2400, height: 1200 }, deviceScaleFactor: 2 });
  // Coloco na aba uma página vazia com fundo branco.
  await aba.setContent('<!doctype html><html><body style="margin:0;background:#fff"><div id="saida"></div></body></html>');
  // Carrego o Mermaid dentro da aba.
  await aba.addScriptTag({ path: MERMAID });
  // Passo o meu tema para o Mermaid.
  await aba.evaluate(cfg => window.mermaid.initialize(cfg), tema);
  // Para cada diagrama...
  for (const arq of arquivos) {
    // ...leio o texto do .mmd...
    const codigo = fs.readFileSync(path.join(FONTES, arq), 'utf8');
    // ...e uso o nome do arquivo sem a extensão para os arquivos de saída.
    const nome = arq.replace(/\.mmd$/, '');
    // Dentro do navegador: o Mermaid desenha o SVG e eu coloco ele na página.
    const svg = await aba.evaluate(async c => {
      // O Mermaid devolve o desenho pronto em texto SVG.
      const { svg } = await window.mermaid.render('diagrama', c);
      // Coloco o desenho na página para poder fotografar depois.
      document.getElementById('saida').innerHTML = svg;
      // Devolvo o texto SVG para o Node gravar.
      return svg;
    }, codigo);
    // Gravo o SVG (com a declaração XML, para abrir em qualquer programa).
    fs.writeFileSync(path.join(SVG, nome + '.svg'), '<?xml version="1.0" encoding="UTF-8"?>\n' + svg);
    // Fotografo só o desenho e gravo como PNG, com fundo branco.
    await aba.locator('#saida svg').screenshot({ path: path.join(PNG, nome + '.png') });
    // Mostro no terminal o que foi feito.
    console.log('ok', nome);
  }
  // Fecho o navegador.
  await navegador.close();
}

// Rodo a função principal; se der erro, mostro e saio com código 1 (falha).
main().catch(e => { console.error(e); process.exit(1); });
