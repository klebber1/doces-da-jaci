// Lê a lista "headers" do render.yaml (fonte única dos cabeçalhos).
// Leitor simples, feito só para o formato deste arquivo: "- path:", "name:", "value:".
const fs = require('fs');
const path = require('path');

function limpar(v) {
  v = v.trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
  return v;
}

function lerCabecalhos() {
  const texto = fs.readFileSync(path.join(__dirname, '..', 'render.yaml'), 'utf8');
  const regras = [];
  let atual = null;
  for (const linha of texto.split(/\r?\n/)) {
    const l = linha.trim();
    if (l.startsWith('#')) continue;
    let m;
    if ((m = l.match(/^- path:\s*(.+)$/))) { atual = { path: limpar(m[1]) }; regras.push(atual); }
    else if (atual && (m = l.match(/^name:\s*(.+)$/))) atual.name = limpar(m[1]);
    else if (atual && (m = l.match(/^value:\s*(.+)$/))) atual.value = limpar(m[1]);
  }
  return regras.filter(r => r.name && r.value);
}

module.exports = { lerCabecalhos };
