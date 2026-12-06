// ============================================================================
// scripts/cabecalhos.js
// Aqui eu leio a lista "headers" do render.yaml. Assim o render.yaml é a fonte
// única dos cabeçalhos: o servidor local e os testes usam exatamente os mesmos
// valores que o Render.
// É um leitor simples, feito só para o formato do meu render.yaml
// (linhas "- path:", "name:" e "value:"). Não é um leitor de YAML completo.
// ============================================================================

// Eu importo o módulo "fs" do Node para ler arquivos do disco.
const fs = require('fs');
// Eu importo o módulo "path" para montar caminhos que funcionam no Windows e no Linux.
const path = require('path');

// Esta função tira espaços das pontas e as aspas que envolvem um valor.
function limpar(v) {
  // Tiro os espaços do começo e do fim.
  v = v.trim();
  // Se o valor começa e termina com aspas duplas, ou com aspas simples...
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1); // ...eu tiro a primeira e a última aspa.
  // Devolvo o valor limpo.
  return v;
}

// Esta função lê o render.yaml e devolve uma lista de regras { path, name, value }.
function lerCabecalhos() {
  // Leio o render.yaml, que fica uma pasta acima desta (na raiz do projeto).
  const texto = fs.readFileSync(path.join(__dirname, '..', 'render.yaml'), 'utf8');
  // Aqui eu vou juntando as regras encontradas.
  const regras = [];
  // "atual" guarda a regra que estou preenchendo no momento.
  let atual = null;
  // Percorro o arquivo linha por linha (aceito quebra de linha do Windows e do Linux).
  for (const linha of texto.split(/\r?\n/)) {
    // Tiro os espaços de recuo para comparar só o conteúdo.
    const l = linha.trim();
    // Linhas de comentário (começam com #) eu pulo.
    if (l.startsWith('#')) continue;
    // "m" recebe o resultado de cada comparação abaixo.
    let m;
    // Uma linha "- path: ..." começa uma regra nova; eu guardo o caminho e coloco a regra na lista.
    if ((m = l.match(/^- path:\s*(.+)$/))) { atual = { path: limpar(m[1]) }; regras.push(atual); }
    // Uma linha "name: ..." dentro de uma regra é o nome do cabeçalho.
    else if (atual && (m = l.match(/^name:\s*(.+)$/))) atual.name = limpar(m[1]);
    // Uma linha "value: ..." dentro de uma regra é o valor do cabeçalho.
    else if (atual && (m = l.match(/^value:\s*(.+)$/))) atual.value = limpar(m[1]);
  }
  // Devolvo só as regras completas (com nome e valor).
  return regras.filter(r => r.name && r.value);
}

// Eu exporto a função para o servidor local e os testes poderem usá-la.
module.exports = { lerCabecalhos };
