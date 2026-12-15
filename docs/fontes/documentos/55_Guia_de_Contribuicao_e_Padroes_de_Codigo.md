---
rotulo: DOC-55
---
# Guia de Contribuição e Padrões de Código

<p class="subtitulo">Como eu mexo no site sem quebrar nada</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Documento | DOC-55 – Guia de Contribuição e Padrões de Código |
| Versão / Situação | 1.1 / Em vigor (aprovado por Kleber Franzotti das Neves em 07/12/2026) |
| Data de elaboração | 06/12/2026 |
| Proprietária | Doces da Jaci – Jaciane (a empresa ainda não tem CNPJ) |
| Elaboração | Kleber Franzotti das Neves |
| Classificação | Interno |

> **Como ler.** **Prática atual** é o que o projeto já faz. **Proposta** é o que eu planejei e ainda vou pôr em prática. **[A DEFINIR]** depende de decisão.

## 1. Objetivo e público

Eu reuni aqui as regras que sigo para alterar o código, as páginas e a documentação do site da Doces da Jaci. Valem para mim e para qualquer pessoa que venha a contribuir.

## 2. Princípios

1. **Simplicidade:** HTML e CSS puros, sem JavaScript, sem servidor e sem dependências no site (RNF006).
2. **Segurança por padrão:** nada de estilo ou script dentro do HTML, nada carregado de outro site (RNF002, RNF003).
3. **Privacidade:** o site não coleta dados (RN04).
4. **Fonte única:** cabeçalhos só no `render.yaml`; textos e preços só no `index.html`.
5. **Tudo que muda comportamento tem teste.**
6. **Documentação acompanha o código**, escrita em primeira pessoa.

## 3. Ambiente

| Item | Orientação |
|---|---|
| Node.js | Versão 22 (arquivo `.node-version`) |
| Instalação | Nenhuma: o site não tem dependências |
| Ver o site | `npm start` (PowerShell: `npm.cmd start`) e abrir http://localhost:3000 |
| Testes | `npm test` (PowerShell: `npm.cmd test`) |
| Documentação | Em `ferramentas/documentacao/`: `npm install` uma vez e depois `npm run tudo` (gera diagramas e PDFs). No Windows, também `npx playwright install chromium` na primeira vez [A CONFIRMAR no meu computador] |

## 4. Estrutura do repositório

| Pasta / arquivo | Conteúdo |
|---|---|
| `public/` | Tudo o que vai para a internet: páginas, CSS, fontes e imagens |
| `tests/site.test.js` | Os 22 testes automáticos |
| `scripts/` | Servidor local e leitor dos cabeçalhos |
| `render.yaml` | Build, publicação e cabeçalhos do Render |
| `docs/` | Guias, fontes da documentação (`fontes/`), diagramas, PDFs e prévias |
| `ferramentas/documentacao/` | Gerador de diagramas e PDFs (tem `package.json` próprio) |

## 5. Padrões de código

| Tema | Regra |
|---|---|
| Comentários | **Toda linha de código é explicada por um comentário em primeira pessoa**, como se eu mesmo tivesse escrito ("aqui eu...", "eu uso..."). |
| HTML | Idioma `pt-BR`; toda imagem com `alt`, `width` e `height`; links do WhatsApp com `target="_blank"` e `rel="noopener noreferrer"`. |
| Comentários no HTML | Não escrever trechos de atributos de verdade dentro de comentários (por exemplo um estilo ou um evento escritos por extenso), porque os testes procuram esses padrões no arquivo inteiro e reprovariam. |
| CSS | Cores só por variáveis do `:root`; contraste mínimo 4,5:1; nada de endereço externo. |
| `render.yaml` | Comentários sempre em linha própria (o leitor do `scripts/cabecalhos.js` ignora linhas que começam com `#`, mas não comentários no fim da linha). |
| JavaScript (Node) | Só módulos do próprio Node; `const` e `let`; nomes em português. |
| Fotos | `.webp`, até 900 px, nome novo a cada troca. |
| Quebra de linha | LF (garantido pelo `.gitattributes`). |
| `package.json` | O JSON não aceita comentários; por isso ele é explicado no README. |

## 6. Testes

- Antes de todo commit: `npm test` com `# fail 0`.
- Mudou a quantidade de produtos: ajusto o número no teste "cada produto tem foto, nome, preço e botão de pedido".
- Recurso novo: escrevo o teste junto.
- Nunca desligo nem apago um teste para conseguir publicar.

## 7. Documentação

- Os textos ficam em Markdown em `docs/fontes/` e os diagramas em Mermaid em `docs/diagramas/fontes/`. Os PDFs e as imagens são gerados e nunca editados à mão.
- Cada documento tem a tabela de identificação e o histórico de revisões no fim.
- O histórico de versões do README recebe uma linha a cada revisão.

## 8. Checklist antes do commit

Está em `docs/checklists.md`, seção "Antes de cada commit".

## Histórico de revisões

| Versão | Data | Responsável | Descrição |
|---|---|---|---|
| 1.0 | 06/12/2026 | Kleber Franzotti das Neves | Primeira versão (Revisão 04 do projeto) |
| 1.1 | 07/12/2026 | Kleber Franzotti das Neves | Documento aprovado e em vigor (Revisão 08); as propostas continuam marcadas como Proposta até serem implantadas |
