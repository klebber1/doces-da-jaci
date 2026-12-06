// ============================================================================
// ferramentas/documentacao/gerar-pdf.js
// Eu uso este programa para transformar cada documento em Markdown
// (docs/fontes/**/*.md) em PDF (docs/pdf/, com as mesmas subpastas), com a
// identidade da Doces da Jaci e o rodapé "RÓTULO — Doces da Jaci — página/total".
// O rótulo vem da primeira parte do arquivo .md (o "cabeçalho" entre as linhas ---).
// Como usar (dentro desta pasta): npm install, depois npm run pdf
// Para gerar só alguns: node gerar-pdf.js RF001 DOC-46
// ============================================================================

// Playwright: abre um navegador Chromium sem janela para "imprimir" o PDF.
const { chromium } = require('playwright');
// marked: converte Markdown em HTML.
const { marked } = require('marked');
// Módulo do Node para ler e gravar arquivos.
const fs = require('fs');
// Módulo do Node para montar caminhos.
const path = require('path');
// Função do Node que transforma um caminho do disco em endereço file://.
const { pathToFileURL } = require('url');

// Raiz do projeto do site: duas pastas acima desta.
const RAIZ = path.join(__dirname, '..', '..');
// Onde ficam os Markdown que eu escrevo.
const FONTES = path.join(RAIZ, 'docs', 'fontes');
// Onde eu gravo os PDFs.
const SAIDA = path.join(RAIZ, 'docs', 'pdf');
// Pasta das fontes do site, usada no estilo do PDF.
const PASTA_FONTES = pathToFileURL(path.join(RAIZ, 'public', 'fontes')).href;
// Leio o meu estilo e troco {{FONTES}} pelo endereço da pasta de fontes.
const CSS = fs.readFileSync(path.join(__dirname, 'doces-pdf.css'), 'utf8').split('{{FONTES}}').join(PASTA_FONTES);
// Rótulos pedidos na linha de comando (se vazio, eu gero todos).
const FILTRO = process.argv.slice(2);

// Esta função procura todos os .md dentro de uma pasta e das subpastas.
function listarMd(pasta) {
  // Leio o conteúdo da pasta, sabendo o que é pasta e o que é arquivo.
  return fs.readdirSync(pasta, { withFileTypes: true }).flatMap(item => {
    // Monto o caminho completo do item.
    const caminho = path.join(pasta, item.name);
    // Se for pasta, procuro dentro dela também.
    if (item.isDirectory()) return listarMd(caminho);
    // Se for .md, entra na lista; se não, fica de fora.
    return item.name.endsWith('.md') ? [caminho] : [];
  // Ordeno para gerar sempre na mesma ordem.
  }).sort();
}

// Esta função separa o cabeçalho (entre as linhas ---) do texto do documento.
function separar(texto) {
  // Procuro o bloco "---" no começo do arquivo.
  const m = texto.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  // Sem cabeçalho: devolvo tudo como texto e nenhum dado.
  if (!m) return { dados: {}, corpo: texto };
  // Aqui eu guardo os pares "chave: valor".
  const dados = {};
  // Para cada linha do cabeçalho...
  for (const linha of m[1].split(/\r?\n/)) {
    // ...separo a chave do valor pelo primeiro ":".
    const p = linha.match(/^(\w+):\s*(.*)$/);
    // Guardo o par, se a linha estiver no formato certo.
    if (p) dados[p[1]] = p[2].trim();
  }
  // Devolvo os dados e o texto que vem depois do cabeçalho.
  return { dados, corpo: texto.slice(m[0].length) };
}

// Função principal.
async function main() {
  // Pego todos os Markdown.
  const arquivos = listarMd(FONTES);
  // Abro o Chromium sem janela.
  const navegador = await chromium.launch();
  // Abro uma aba.
  const aba = await navegador.newPage();
  // Conto quantos PDFs eu gerei.
  let total = 0;
  // Para cada documento...
  for (const md of arquivos) {
    // ...separo o cabeçalho do texto.
    const { dados, corpo } = separar(fs.readFileSync(md, 'utf8'));
    // O rótulo do rodapé (por exemplo RF001 ou DOC-46); se faltar, uso o nome do arquivo.
    const rotulo = dados.rotulo || path.basename(md, '.md');
    // Se pedi só alguns rótulos e este não está entre eles, pulo.
    if (FILTRO.length && !FILTRO.includes(rotulo)) continue;
    // Converto o Markdown em HTML.
    let html = marked.parse(corpo);
    // A primeira tabela do documento é a de identificação: ganha a classe "meta".
    html = html.replace('<table>', '<table class="meta">');
    // Endereço da pasta do .md, para os caminhos das imagens funcionarem.
    const base = pathToFileURL(path.dirname(md) + path.sep).href;
    // Monto a página completa: idioma, codificação, endereço base e estilo.
    const pagina = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><base href="${base}"><style>${CSS}</style></head><body>${html}</body></html>`;
    // Gravo a página num arquivo temporário ao lado desta ferramenta.
    const tmp = path.join(__dirname, '.tmp.html');
    fs.writeFileSync(tmp, pagina);
    // Abro a página no navegador e espero tudo carregar (fontes e imagens).
    await aba.goto(pathToFileURL(tmp).href, { waitUntil: 'networkidle' });
    // Espero as fontes ficarem prontas, para o texto não sair na fonte errada.
    await aba.evaluate(() => document.fonts.ready);
    // O PDF vai para docs/pdf, na mesma subpasta que o .md tinha em docs/fontes.
    const destino = path.join(SAIDA, path.relative(FONTES, md)).replace(/\.md$/, '.pdf');
    // Crio a subpasta de destino, se precisar.
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    // "Imprimo" o PDF em A4, com as cores de fundo e o meu rodapé numerado.
    await aba.pdf({
      path: destino, format: 'A4', printBackground: true, preferCSSPageSize: true,
      // Ligo cabeçalho e rodapé da impressão.
      displayHeaderFooter: true,
      // Cabeçalho vazio.
      headerTemplate: '<span></span>',
      // Rodapé: rótulo, nome da confeitaria, página atual e total de páginas.
      footerTemplate: `<div style="width:100%;text-align:center;font-family:'DejaVu Sans',sans-serif;font-size:8px;color:#7a5a48">${rotulo} — Doces da Jaci — <span class="pageNumber"></span>/<span class="totalPages"></span></div>`
    });
    // Mostro no terminal o que foi gerado.
    console.log('ok', path.relative(RAIZ, destino));
    // Conto mais um.
    total++;
  }
  // Fecho o navegador.
  await navegador.close();
  // Apago o arquivo temporário.
  fs.rmSync(path.join(__dirname, '.tmp.html'), { force: true });
  // Mostro o total.
  console.log(`${total} PDF(s) gerado(s).`);
}

// Rodo a função principal; se der erro, mostro e saio com código 1 (falha).
main().catch(e => { console.error(e); process.exit(1); });
