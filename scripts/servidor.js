// ============================================================================
// scripts/servidor.js
// Meu servidor local para ver o site no computador: npm start
// Ele abre em http://localhost:3000 e usa os MESMOS cabeçalhos de segurança do
// render.yaml (lidos de lá), para eu ver no navegador o que o Render faz.
// Não precisa instalar nada: só o Node.js 22.
// ============================================================================

// Módulo do Node que cria servidores web.
const http = require('http');
// Módulo do Node que lê arquivos do disco.
const fs = require('fs');
// Módulo do Node que monta caminhos de pastas.
const path = require('path');
// Minha função que lê os cabeçalhos do render.yaml.
const { lerCabecalhos } = require('./cabecalhos');

// Pasta que eu sirvo: a mesma public/ que o Render publica.
const PASTA = path.join(__dirname, '..', 'public');
// Porta do servidor: uso a variável PORTA se existir; se não, 3000.
const PORTA = Number(process.env.PORTA) || 3000;
// Tipo de cada arquivo pela extensão, para o navegador saber como abrir.
const TIPOS = {
  // Páginas e estilos em texto UTF-8.
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  // Imagens.
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  // Fontes, sitemap e robots.
  '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8'
};
// Leio as regras de cabeçalho uma vez só, quando o servidor liga.
const regras = lerCabecalhos();

// Esta função coloca na resposta os cabeçalhos cujo caminho combina com o endereço pedido.
function aplicarCabecalhos(res, url) {
  // Passo por todas as regras do render.yaml.
  for (const r of regras) {
    // A regra vale se for "/*" (tudo), se o endereço for igual ao caminho...
    const casa = r.path === '/*' || r.path === url ||
      // ...ou se o caminho terminar em "/*" e o endereço começar pela mesma pasta.
      (r.path.endsWith('/*') && url.startsWith(r.path.slice(0, -1)));
    // O "upgrade-insecure-requests" quebraria o http://localhost, então eu tiro ele só aqui no servidor local.
    if (casa) res.setHeader(r.name, r.value.replace('; upgrade-insecure-requests', ''));
  }
}

// Crio o servidor: esta função roda a cada pedido do navegador.
http.createServer((req, res) => {
  // Pego o endereço pedido sem a parte depois do "?" e decodifico acentos e espaços.
  const url = decodeURIComponent(req.url.split('?')[0]);
  // Monto o caminho do arquivo; o endereço "/" vira o index.html.
  let arquivo = path.join(PASTA, url === '/' ? 'index.html' : url);
  // Proteção: se o caminho tentar sair da pasta public/ (por exemplo com "../"), eu recuso.
  if (!arquivo.startsWith(PASTA)) { res.writeHead(400); return res.end(); }
  // Coloco os cabeçalhos de segurança e de cache.
  aplicarCabecalhos(res, url);
  // Leio o arquivo do disco.
  fs.readFile(arquivo, (erro, dados) => {
    // Se o arquivo não existe (ou é uma pasta)...
    if (erro) {
      // ...respondo com o código 404 e o tipo HTML...
      res.writeHead(404, { 'Content-Type': TIPOS['.html'] });
      // ...e mostro a minha página 404.html.
      return res.end(fs.readFileSync(path.join(PASTA, '404.html')));
    }
    // Se deu certo, respondo 200 com o tipo do arquivo (ou um tipo genérico, se a extensão for desconhecida).
    res.writeHead(200, { 'Content-Type': TIPOS[path.extname(arquivo)] || 'application/octet-stream' });
    // Envio o conteúdo do arquivo.
    res.end(dados);
  });
// Ligo o servidor na porta escolhida e mostro o endereço no terminal.
}).listen(PORTA, () => console.log(`Site em http://localhost:${PORTA}  (Ctrl+C para parar)`));
