// Servidor local (npm start): mostra a pasta dist/ em http://localhost:3000 com
// os mesmos cabeçalhos do render.yaml. Só aceita conexões do próprio computador.

const http = require('http');
const fs = require('fs');
const path = require('path');
const { lerCabecalhos } = require('./cabecalhos');

const PASTA = path.join(__dirname, '..', 'dist');
const PORTA = Number(process.env.PORTA) || 3000;
const TIPOS = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.ico': 'image/x-icon', '.svg': 'image/svg+xml', '.js': 'text/javascript; charset=utf-8',
  '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8'
};
const regras = lerCabecalhos();

// Aplica as regras cujo caminho combina com o endereço ("/*" vale para tudo).
function aplicarCabecalhos(res, url) {
  for (const r of regras) {
    const casa = r.path === '/*' || r.path === url ||
      (r.path.endsWith('/*') && url.startsWith(r.path.slice(0, -1)));
    // O upgrade-insecure-requests quebraria o http://localhost.
    if (casa) res.setHeader(r.name, r.value.replace('; upgrade-insecure-requests', ''));
  }
}

http.createServer((req, res) => {
  // Endereço mal formado (ex.: "/%E0%A4%A") derrubaria o servidor: respondo 400.
  let url;
  try { url = decodeURIComponent(req.url.split('?')[0]); } catch { res.writeHead(400); return res.end(); }
  const arquivo = path.join(PASTA, url === '/' ? 'index.html' : url);
  // Recuso caminhos que saiam de dist/ (como "../"); o path.sep impede que uma
  // pasta vizinha de nome parecido ("dist-velha") passe.
  if (!arquivo.startsWith(PASTA + path.sep)) { res.writeHead(400); return res.end(); }
  aplicarCabecalhos(res, url);
  fs.readFile(arquivo, (erro, dados) => {
    if (erro) {
      res.writeHead(404, { 'Content-Type': TIPOS['.html'] });
      return res.end(fs.readFileSync(path.join(PASTA, '404.html')));
    }
    res.writeHead(200, { 'Content-Type': TIPOS[path.extname(arquivo)] || 'application/octet-stream' });
    res.end(dados);
  });
}).listen(PORTA, '127.0.0.1', () => console.log(`Site em http://localhost:${PORTA}  (Ctrl+C para parar)`));
