// ============================================================================
// ferramentas/documentacao/tema-mermaid.js
// Aqui eu guardo as cores e a fonte que os diagramas usam, tiradas do logo da
// Doces da Jaci. O gerar-diagramas.js lê este arquivo.
// ============================================================================

// Eu exporto a configuração para o gerador usar.
module.exports = {
  // Não deixo o Mermaid desenhar sozinho ao abrir a página: eu mando desenhar um por um.
  startOnLoad: false,
  // Tema "base": o único que aceita que eu troque todas as cores.
  theme: 'base',
  // Fonte comum, que existe em qualquer computador, para o SVG abrir igual em todo lugar.
  fontFamily: 'Arial, Helvetica, sans-serif',
  // Cores do tema.
  themeVariables: {
    // Mesma fonte dentro do tema.
    fontFamily: 'Arial, Helvetica, sans-serif',
    // Tamanho do texto nos diagramas.
    fontSize: '15px',
    // Fundo das caixas: creme claro do site.
    primaryColor: '#FFF3E3',
    // Borda das caixas: marrom do logo.
    primaryBorderColor: '#5B3A29',
    // Texto das caixas: marrom.
    primaryTextColor: '#5B3A29',
    // Cor das setas e linhas: marrom.
    lineColor: '#5B3A29',
    // Segunda cor de caixa: creme do logo.
    secondaryColor: '#F8D7AE',
    // Terceira cor de caixa: pêssego.
    tertiaryColor: '#FDEBD8',
    // Fundo dos grupos (subgraph): quase branco.
    clusterBkg: '#FFFCF7',
    // Borda dos grupos: laranja do logo.
    clusterBorder: '#E8804F',
    // Fundo das notas: pêssego claro.
    noteBkgColor: '#FDEBD8',
    // Borda das notas: laranja do logo.
    noteBorderColor: '#E8804F',
    // Texto das notas: marrom.
    noteTextColor: '#5B3A29',
    // Caixas dos participantes no diagrama de sequência: creme.
    actorBkg: '#F8D7AE',
    // Borda dos participantes: marrom.
    actorBorder: '#5B3A29',
    // Texto dos participantes: marrom.
    actorTextColor: '#5B3A29',
    // Linha vertical de cada participante: pêssego.
    actorLineColor: '#F4B98A',
    // Setas das mensagens: marrom.
    signalColor: '#5B3A29',
    // Texto das mensagens: marrom.
    signalTextColor: '#5B3A29',
    // Fundo dos rótulos das setas: creme claro, para o texto não se misturar com a linha.
    edgeLabelBackground: '#FFF3E3'
  },
  // Ajustes do fluxograma: curvas suaves e espaço para o texto.
  flowchart: { curve: 'basis', padding: 12, htmlLabels: true },
  // Ajustes do diagrama de sequência: espaço entre participantes e numeração das mensagens.
  sequence: { actorMargin: 60, showSequenceNumbers: true }
};
