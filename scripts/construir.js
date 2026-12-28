// Construção do site: src/ (código-fonte comentado) -> dist/ (o que o Render publica).
// Monta o cardápio a partir de src/dados/cardapio.json, junta as partes do CSS,
// tira os comentários e copia o resto. Só usa módulos do Node 22.

const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, '..', 'src');
const DIST = path.join(__dirname, '..', 'dist');
// O cardápio entra no index.html e as partes do CSS entram no estilo.css.
const NAO_COPIAR = new Set(['dados', 'css/base.css', 'css/layout.css', 'css/componentes.css', 'css/responsivo.css']);

// Todo texto do cardápio passa por aqui, para nunca virar código na página.
function escapar(texto) {
  return String(texto)
    // O & vem primeiro para não estragar os códigos das linhas seguintes.
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Prende o "R$" ao número (&nbsp;) para o preço não quebrar em duas linhas.
// A troca é feita por função porque, num texto de troca, "$&" é código especial.
function texto(t) {
  return escapar(t).replace(/R\$ /g, () => 'R$&nbsp;');
}

// 25 -> "R$&nbsp;25,00".
function preco(valor) {
  return 'R$&nbsp;' + Number(valor).toFixed(2).replace('.', ',');
}

// Nome do clique no painel do contador: "Bolo de fubá" -> "bolo-de-fuba".
function apelido(nome) {
  return nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

// Mensagem do WhatsApp para o link. Também codifico ! ' ( ) *, que o
// encodeURIComponent deixa passar, para o link sair igual ao que eu escrevia à mão.
function codificar(mensagem) {
  return encodeURIComponent(mensagem).replace(/[!'()*]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());
}

// Tira comentários e linhas vazias de HTML, SVG e XML.
function limparHtml(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/[ \t]+$/gm, '')
    .replace(/\n{2,}/g, '\n')
    .replace(/^\n/, '');
}

// Tira comentários, recuos e linhas vazias do CSS.
function limparCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .split('\n').map(l => l.trim()).filter(Boolean).join('\n') + '\n';
}

function gravar(relativo, conteudo) {
  const destino = path.join(DIST, relativo);
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, conteudo);
}

// Um cardápio com erro para a construção e, assim, nunca vai ao ar.
function erro(mensagem) {
  throw new Error('cardapio.json: ' + mensagem);
}

// Lê o cardápio e confere os campos obrigatórios.
function lerCardapio() {
  const cardapio = JSON.parse(fs.readFileSync(path.join(SRC, 'dados', 'cardapio.json'), 'utf8'));
  if (!/^\d{12,13}$/.test(cardapio.whatsapp || '')) erro('whatsapp deve ter só os 12 ou 13 dígitos do número');
  if (!Array.isArray(cardapio.categorias) || cardapio.categorias.length === 0) erro('sem categorias');
  const ids = new Set();
  for (const c of cardapio.categorias) {
    // O id vira o endereço do atalho (#bolos).
    if (!/^[a-z0-9-]+$/.test(c.id || '')) erro(`id de categoria inválido: "${c.id}"`);
    if (ids.has(c.id)) erro(`id de categoria repetido: "${c.id}"`);
    ids.add(c.id);
    if (!c.titulo) erro(`categoria "${c.id}" sem título`);
    if (!Array.isArray(c.produtos) || c.produtos.length === 0) erro(`categoria "${c.id}" sem produtos`);
    for (const p of c.produtos) {
      const n = p.nome || '(sem nome)';
      for (const campo of ['nome', 'botao', 'mensagem']) if (!p[campo]) erro(`"${n}" sem ${campo}`);
      // A Lei 10.962/2004 pede o preço junto da foto.
      if (!(typeof p.preco === 'number' && p.preco > 0)) erro(`"${n}" com preço inválido`);
      const f = p.foto || {};
      if (!f.arquivo || !f.alt || !f.largura || !f.altura) erro(`"${n}" com foto incompleta (arquivo, alt, largura e altura)`);
      if (!fs.existsSync(path.join(SRC, 'img', 'produtos', f.arquivo))) erro(`foto não encontrada: img/produtos/${f.arquivo}`);
    }
  }
  return cardapio;
}

// Cartão de um doce. A etiqueta de preço fica escondida do leitor de tela
// (aria-hidden), que lê o preço logo depois do nome: "Bolo de fubá, R$ 25,00".
function cartaoDoProduto(p, whatsapp) {
  const f = p.foto;
  // Recorte: foto sem fundo, mostrada inteira sobre o creme.
  let classeFoto = f.recorte ? 'produto__foto produto__foto--recorte' : 'produto__foto';
  // Ampliada: foto com suporte alto; o bolo cresce e o pé do suporte sai por baixo do cartão.
  if (f.ampliar) classeFoto += ' produto__foto--ampliada';
  const valor = (p.precoPrefixo ? texto(p.precoPrefixo) + ' ' : '') + preco(p.preco);
  const descricao = p.descricao ? `\n            <p class="produto__desc">${texto(p.descricao)}</p>` : '';
  return `        <li class="produto">
          <div class="${classeFoto}">
            <img src="img/produtos/${f.arquivo}" alt="${texto(f.alt)}" width="${f.largura}" height="${f.altura}" loading="lazy">
            <p class="produto__preco" aria-hidden="true">${valor}</p>
          </div>
          <div class="produto__corpo">
            <h3>${texto(p.nome)}<span class="so-leitor">, ${valor}</span></h3>${descricao}
            <a class="btn btn--contorno" href="https://wa.me/${whatsapp}?text=${codificar(p.mensagem)}" data-goatcounter-click="whatsapp-${apelido(p.nome)}" data-goatcounter-title="WhatsApp: ${texto(p.nome)}" target="_blank" rel="noopener noreferrer">
              <svg class="icone" aria-hidden="true"><use href="img/icones-v2.svg#i-whatsapp"/></svg>${texto(p.botao)}<span class="so-leitor"> ${texto(p.nome.toLowerCase())} (abre o WhatsApp em nova aba)</span>
            </a>
          </div>
        </li>`;
}

// Seção de uma categoria. A dica de arrastar só aparece no celular e fica
// escondida do leitor de tela, que já percorre a lista inteira.
function secaoDaCategoria(c, whatsapp) {
  const nota = c.nota ? `\n        <p>${texto(c.nota)}</p>` : '';
  const dica = c.dicaArrastar ? `\n      <p class="dica-arrastar" aria-hidden="true">${texto(c.dicaArrastar)}</p>` : '';
  return `    <section id="${c.id}" class="categoria" aria-labelledby="titulo-${c.id}">
      <div class="categoria__cabeca">
        <h2 id="titulo-${c.id}">${texto(c.titulo)}</h2>${nota}
      </div>
      <ul class="cartoes">
${c.produtos.map(p => cartaoDoProduto(p, whatsapp)).join('\n')}
      </ul>${dica}
    </section>`;
}

// Atalho da barra de categorias; a bolinha conta os doces sozinha.
function atalhoDaCategoria(c) {
  return `        <li><a href="#${c.id}">${texto(c.titulo)} <span class="contador">${c.produtos.length}</span></a></li>`;
}

// Troca cada @import do estilo.css pelo conteúdo do arquivo, na mesma ordem.
function juntarCss() {
  const indice = fs.readFileSync(path.join(SRC, 'css', 'estilo.css'), 'utf8');
  const junto = indice.replace(/@import "([^"]+)";/g, (_, arquivo) => fs.readFileSync(path.join(SRC, 'css', arquivo), 'utf8'));
  return limparCss(junto);
}

function construir() {
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(DIST);

  const cardapio = lerCardapio();
  let index = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');
  for (const marca of ['<!-- @categorias -->', '<!-- @cardapio -->']) {
    if (index.split(marca).length !== 2) throw new Error(`src/index.html: a marca ${marca} tem que aparecer exatamente uma vez`);
  }
  // Uso função no replace para o "$" de "R$" não ser lido como código especial.
  index = index.replace('<!-- @categorias -->', () => cardapio.categorias.map(atalhoDaCategoria).join('\n'));
  index = index.replace('<!-- @cardapio -->', () => cardapio.categorias.map(c => secaoDaCategoria(c, cardapio.whatsapp)).join('\n'));
  gravar('index.html', limparHtml(index));
  for (const pagina of ['404.html', 'privacidade.html']) gravar(pagina, limparHtml(fs.readFileSync(path.join(SRC, pagina), 'utf8')));

  gravar('css/estilo.css', juntarCss());
  gravar('css/fontes.css', limparCss(fs.readFileSync(path.join(SRC, 'css', 'fontes.css'), 'utf8')));

  // Data de hoje em Brasília; o 'en-CA' escreve no formato AAAA-MM-DD do sitemap.
  const hoje = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date());
  gravar('sitemap.xml', limparHtml(fs.readFileSync(path.join(SRC, 'sitemap.xml'), 'utf8')).replaceAll('@data', hoje));
  gravar('img/icones-v2.svg', limparHtml(fs.readFileSync(path.join(SRC, 'img', 'icones-v2.svg'), 'utf8')));

  // O resto (fotos, fontes, robots.txt) é copiado como está.
  const feitos = new Set(['index.html', '404.html', 'privacidade.html', 'css/estilo.css', 'css/fontes.css', 'sitemap.xml', 'img/icones-v2.svg']);
  for (const relativo of fs.readdirSync(SRC, { recursive: true })) {
    // No Windows o separador é "\".
    const r = relativo.split(path.sep).join('/');
    const origem = path.join(SRC, relativo);
    if (fs.statSync(origem).isDirectory() || feitos.has(r) || NAO_COPIAR.has(r) || NAO_COPIAR.has(r.split('/')[0])) continue;
    gravar(r, fs.readFileSync(origem));
  }

  const kb = f => (fs.statSync(f).size / 1024).toFixed(1) + ' KB';
  const doces = cardapio.categorias.reduce((soma, c) => soma + c.produtos.length, 0);
  console.log(`Site construído em dist/ (${cardapio.categorias.length} categorias, ${doces} doces).`);
  console.log(`  index.html: ${kb(path.join(SRC, 'index.html'))} no src/ -> ${kb(path.join(DIST, 'index.html'))} publicado`);
  console.log(`  estilo.css (junto): ${kb(path.join(DIST, 'css', 'estilo.css'))} publicado`);
}

// Os testes importam as funções sem construir.
if (require.main === module) construir();

module.exports = { construir, apelido, codificar, preco, escapar, limparHtml, limparCss, lerCardapio };
