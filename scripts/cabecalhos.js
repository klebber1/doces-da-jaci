// Lê a lista "headers" do render.yaml, para o servidor local e os testes usarem
// os mesmos cabeçalhos do Render. Só entende o formato do meu render.yaml
// (linhas "- path:", "name:" e "value:"); não é um leitor de YAML completo.

const fs = require('fs');
const path = require('path');

// Tira espaços das pontas e as aspas que envolvem o valor.
function limpar(v) {
  v = v.trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
  return v;
}

// Devolve uma lista de regras { path, name, value }.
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
