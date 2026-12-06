// ============================================================================
// Servidor local para ver o site no computador: npm start
// Abre em http://localhost:3000 e usa os MESMOS cabeçalhos de segurança do
// render.yaml (lidos de lá), para você ver no navegador o que o Render faz.
// Não precisa instalar nada (só Node.js 22).
// ============================================================================
const http = require('http');
const fs = require('fs');
const path = require('path');
const { lerCabecalhos } = require('./cabecalhos');

const PASTA = path.join(__dirname, '..', 'public');
const PORTA = Number(process.env.PORTA) || 3000;
const TIPOS = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8'
};
const regras = lerCabecalhos();

function aplicarCabecalhos(res, url) {
  for (const r of regras) {
    const casa = r.path === '/*' || r.path === url ||
      (r.path.endsWith('/*') && url.startsWith(r.path.slice(0, -1)));
    // upgrade-insecure-requests quebraria o http://localhost; tiramos só aqui.
    if (casa) res.setHeader(r.name, r.value.replace('; upgrade-insecure-requests', ''));
  }
}

http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  let arquivo = path.join(PASTA, url === '/' ? 'index.html' : url);
  if (!arquivo.startsWith(PASTA)) { res.writeHead(400); return res.end(); }
  aplicarCabecalhos(res, url);
  fs.readFile(arquivo, (erro, dados) => {
    if (erro) {
      res.writeHead(404, { 'Content-Type': TIPOS['.html'] });
      return res.end(fs.readFileSync(path.join(PASTA, '404.html')));
    }
    res.writeHead(200, { 'Content-Type': TIPOS[path.extname(arquivo)] || 'application/octet-stream' });
    res.end(dados);
  });
}).listen(PORTA, () => console.log(`Site em http://localhost:${PORTA}  (Ctrl+C para parar)`));
