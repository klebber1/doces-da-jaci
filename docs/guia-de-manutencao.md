# Guia de manutenção: como eu mudo preços, textos, fotos e produtos

Desde a versão 1.3.0, o cardápio fica no arquivo `src/dados/cardapio.json`, que eu edito no VS Code.
A construção (`scripts/construir.js`) monta a partir dele os cartões dos doces e a barra de categorias.
Depois de cada mudança eu rodo os testes, confiro no navegador e só então faço o commit.

## Como o cardápio está organizado

O arquivo tem o número do WhatsApp e a lista de categorias (Bolos, Bolo gelado e Travessas). Cada categoria tem:

| Campo | Para quê |
|---|---|
| `id` | Endereço do atalho na barra (por exemplo `bolos` vira `#bolos`). Só letras minúsculas, números e hífen |
| `titulo` | Nome da categoria |
| `nota` | Frase abaixo do título (por exemplo "Todos servem de 4 a 6 pessoas.") |
| `dicaArrastar` | Opcional. Frase que aparece só no celular quando há vários cartões |
| `produtos` | Lista de doces da categoria |

Cada produto é um bloco como este:

```json
{
  "nome": "Bolo de laranja",
  "descricao": "Com ou sem calda.",
  "preco": 25.00,
  "botao": "Pedir",
  "mensagem": "Olá! Quero pedir: Bolo de laranja. Com ou sem calda? ",
  "foto": {
    "arquivo": "laranja-v2.webp",
    "largura": 760,
    "altura": 733,
    "alt": "Bolo de laranja sobre prato de vidro com pé dourado",
    "recorte": true
  }
}
```

| Campo | Para quê |
|---|---|
| `nome` | Título do cartão |
| `descricao` | Opcional. Frase abaixo do nome |
| `preco` | Número com ponto: `25.00`. A construção escreve "R$ 25,00" |
| `precoPrefixo` | Opcional. Texto antes do preço, como `"a partir de"` nas travessas |
| `botao` | Texto do botão: `Pedir` ou `Encomendar` |
| `mensagem` | Texto que já aparece escrito no WhatsApp do cliente, em português normal (a construção codifica para o link) |
| `foto.arquivo` | Nome do arquivo em `src/img/produtos/` |
| `foto.largura` e `foto.altura` | Tamanho real da foto, em pixels |
| `foto.alt` | Descrição da foto para quem não enxerga |
| `foto.recorte` | `true` quando a foto tem o fundo removido e deve aparecer inteira; `false` quando deve preencher a área toda |
| `foto.ampliar` | Opcional. `true` quando o bolo está num suporte alto e fica pequeno no cartão: a foto ocupa a largura do cartão, alinhada por cima, e o pé do suporte pode sair por baixo. Nada é cortado dos lados. Uso hoje no fubá, na laranja e no limão (desde a versão 1.3.1) |

Campos que começam com `_` (como `_nota`) são anotações minhas e não aparecem no site.
Cuidado com a sintaxe do JSON: textos entre aspas duplas, vírgula entre os campos e nenhuma vírgula depois do último. Se eu errar, a construção para e mostra a mensagem; nada vai ao ar com erro.

## Mudar um preço

1. Troco o número em `"preco"`. Uso ponto: `27.90`.
2. Nas travessas, o preço mínimo também aparece no cabeçalho da categoria (`"nota": "Sob encomenda, a partir de R$ 50,00."`). Troco nos dois. O preço precisa ficar junto da foto (Lei 10.962/2004): não uso "sob consulta".

## Mudar um texto

- Nome: `"nome"`. Se eu mudo o nome, mudo também o `"alt"` da foto e a `"mensagem"`.
- Descrição: `"descricao"`. Se o produto não tem descrição, apago a linha.
- Quantas pessoas serve: nos bolos, na `"nota"` da categoria. Se um bolo servir outra quantidade, escrevo na descrição dele.
- Mensagem do WhatsApp: `"mensagem"`, com acentos normais. Quando o bolo tem versões, termino com a pergunta (por exemplo `"Bolo de fubá. Versão: "`), para o cliente só completar.

## Trocar ou incluir uma foto

1. Preparo a foto: com fundo removido ou normal, **até 900 px no lado maior**, no formato **.webp** (o squoosh.app converte no navegador, sem enviar a foto para fora).
2. Salvo em `src/img/produtos/` com **nome novo** (por exemplo `laranja-v3.webp`). O navegador dos clientes guarda as fotos por 7 dias e não veria a troca com o mesmo nome.
3. No produto, troco `"arquivo"`, `"largura"` e `"altura"` pelo tamanho real da foto nova, e ajusto `"recorte"`.
4. Apago a foto antiga se nenhum outro produto a usa.

## Incluir ou tirar um produto

- **Incluir:** copio um produto inteiro da mesma categoria, colo logo abaixo (com vírgula entre os dois) e troco os campos.
- **Tirar:** apago o bloco do produto. Se era o único da categoria, apago a categoria inteira. Se for voltar depois, guardo o bloco num arquivo de texto à parte.
- Nos dois casos, a barra de categorias e o número de cada categoria se atualizam sozinhos. Só ajusto o total esperado em `tests/unidade/site.test.js` (`assert.equal(produtos.length, 8`).

## Conferir e publicar

1. `npm test` (no PowerShell: `npm.cmd test`). Precisa terminar com `# fail 0`.
2. `npm start`, abro http://localhost:3000, confiro a mudança e clico no botão do WhatsApp do produto.
3. Confiro no modo celular também (no Chrome: F12 e o ícone de celular). Se eu mexi no layout, rodo também `npm run teste:navegador`.
4. Faço o commit e o push pelo VS Code. O Render constrói, testa e publica sozinho em alguns minutos (aba *Events*).
5. Atualizo o histórico de versões no fim do `README.md`.

A data do `sitemap.xml` é colocada sozinha pela construção.

## Mudar uma cor

No `:root` de `src/css/base.css`, troco o código da cor (por exemplo `--marrom: #5B3A29;`).
Cuido do contraste: texto branco sobre a cor, ou a cor sobre o fundo creme, precisa de no mínimo 4,5:1. Confiro em https://webaim.org/resources/contrastchecker/.
Não apago a linha `color-scheme: only light;` do `:root`, nem a `<meta name="color-scheme" content="only light">` das páginas: são elas que impedem o navegador do celular de escurecer o site sozinho (há um teste que confere isso).

## Mudar a página em si

Título, destaque, "Como pedir" e rodapé ficam em `src/index.html`. Os quadros de entrega, horário e pagamento ficam no `<dl class="info-pedido">` da seção "Como pedir": cada quadro é um `<div>` com `<dt>` (título) e `<dd>` (texto). Para incluir a antecedência, eu copio um `<div>` e troco os textos; o teste CT27 confere os que existem hoje. Os ícones do rodapé (Instagram, e-mail, Facebook e TikTok) ficam lado a lado em `<ul class="rodape__social">`, e os desenhos em `src/img/icones-v2.svg` (`#i-instagram`, `#i-email`, `#i-facebook`, `#i-tiktok`). Facebook e TikTok ainda não existem: ficam sem link, com "Em breve". Quando a conta existir, eu troco o `<li class="rodape__embreve">` por um link igual ao do Instagram, com o endereço, o `aria-label` e um `data-goatcounter-click` próprio, e ajusto o teste "rodapé: e-mail, Facebook e TikTok".

**Regra do cache:** o navegador guarda as imagens por 7 dias (`/img/*` no `render.yaml`). Por isso, quando eu mudo uma imagem ou o arquivo de ícones, eu dou um nome novo ao arquivo (por exemplo `icones-v3.svg`) e troco o nome em todos os lugares que o usam. O teste CT28 avisa se o arquivo de ícones mudou sem trocar de nome. Na versão 1.5.0 o ícone do Instagram foi posto no `icones.svg` sem trocar o nome, e não apareceu para quem já tinha visitado o site; a 1.5.2 corrigiu com o `icones-v2.svg`. Se a confeitaria definir um valor de entrega, eu troco a frase "Taxa de entrega: a consultar pelo WhatsApp..." pelo valor (por exemplo, por cidade) e ajusto o CT27. Os estilos ficam em `src/css/`: `base.css` (cores e texto), `layout.css` (áreas da página), `componentes.css` (botões e cartões) e `responsivo.css` (celular, telas estreitas, celular deitado e alto contraste).
