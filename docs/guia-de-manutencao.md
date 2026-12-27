# Guia de manutenção: como eu mudo preços, textos, fotos e produtos

Tudo o que aparece no site fica no arquivo `public/index.html`, que eu edito no VS Code.
Depois de cada mudança eu rodo os testes, confiro no navegador e só então faço o commit.

## Antes de começar

1. Abro a pasta do projeto no VS Code.
2. Abro `public/index.html`. O cardápio fica entre os comentários `PRODUTOS (CARDÁPIO)` e `RODAPÉ`.
   Ele tem a barra de categorias (`<nav class="categorias">`), a categoria Bolos (`id="bolos"`), a categoria Bolo gelado (`id="bolo-gelado"`), a categoria Travessas (`id="travessas"`) e o passo a passo "Como pedir".
3. Cada produto é um bloco como este (os comentários explicam cada linha):

```html
<!-- Bolo de laranja (foto com o fundo removido: a variação recorte mostra o bolo e o prato inteiros) -->
<li class="produto">
  <!-- Foto e etiqueta de preço. -->
  <div class="produto__foto produto__foto--recorte">
    <!-- Foto com descrição. -->
    <img src="img/laranja-v2.webp" alt="Bolo de laranja sobre prato de vidro com pé dourado" width="760" height="733" loading="lazy">
    <!-- Preço. -->
    <p class="produto__preco">R$&nbsp;25,00</p>
  </div>
  <!-- Textos e botão. -->
  <div class="produto__corpo">
    <!-- Nome do produto. -->
    <h3>Bolo de laranja</h3>
    <!-- Descrição (opcional: se o produto não tiver, apago esta linha). -->
    <p class="produto__desc">Com ou sem calda.</p>
    <!-- Botão de pedido com a mensagem pronta: "Olá! Quero pedir: Bolo de laranja. Com ou sem calda? ". -->
    <a class="btn btn--contorno" href="https://wa.me/5519999457219?text=Ol%C3%A1%21%20Quero%20pedir%3A%20Bolo%20de%20laranja.%20Com%20ou%20sem%20calda%3F%20" target="_blank" rel="noopener noreferrer">
      <svg class="icone" aria-hidden="true"><use href="#i-whatsapp"/></svg>Pedir<span class="so-leitor"> bolo de laranja</span>
    </a>
  </div>
</li>
```

A porção dos bolos ("Todos servem de 4 a 6 pessoas.") fica uma vez só, no cabeçalho da categoria (`<div class="categoria__cabeca">`). Se um bolo novo servir outra quantidade, acrescento no bloco dele, logo abaixo do nome, a linha `<p class="produto__desc">Serve de X a Y pessoas.</p>`.

## Mudar um preço

1. Acho o bloco do produto.
2. Troco o valor em `<p class="produto__preco">R$&nbsp;25,00</p>`.
   - Mantenho o `R$&nbsp;`: é um espaço que não deixa o "R$" se separar do número numa quebra de linha.
   - Uso vírgula e dois centavos, por exemplo `27,90`. O teste reprova outro formato.
3. No bolo de coco gelado, o preço é da unidade; a frase "Vendido por unidade." fica no cabeçalho da categoria Bolo gelado.
4. Nas travessas, o preço mínimo aparece em dois lugares: no cabeçalho da categoria ("Sob encomenda, a partir de R$&nbsp;50,00.") e na etiqueta de cada foto (`a partir de R$&nbsp;50,00`). Troco nos dois. O preço precisa ficar junto da foto (Lei 10.962/2004): não uso "sob consulta".
4. Atualizo também o `<lastmod>` em `public/sitemap.xml` com a data do dia.

## Mudar um texto

- Nome: dentro de `<h3>...</h3>`. Se eu mudo o nome, mudo também o `alt` da foto e o nome no link do WhatsApp (próxima seção).
- Descrição: `<p class="produto__desc">...</p>`. Se o produto não tem descrição, apago a linha inteira.
- Quantas pessoas serve: nos bolos, no cabeçalho da categoria (veja acima); no bolo gelado, o cabeçalho diz "Vendido por unidade." (não há porção informada pela confeitaria).
- O texto "Pedir" do botão vem acompanhado de `<span class="so-leitor"> nome do doce</span>`, que só o leitor de tela lê. Se eu mudo o nome, mudo também esse trecho.

## Mudar o nome no link do WhatsApp

A mensagem que aparece no WhatsApp do cliente vai codificada no fim do link, depois de `?text=`.
Espaço vira `%20`, "á" vira `%C3%A1`, "ã" vira `%C3%A3`, "ç" vira `%C3%A7`, "é" vira `%C3%A9`, ":" vira `%3A` e "!" vira `%21`.

O jeito mais fácil: no navegador, aperto F12, vou na aba *Console* e digito (trocando o nome):

```js
'https://wa.me/5519999457219?text=' + encodeURIComponent('Olá! Quero pedir: Bolo de chocolate')
```

Quando o bolo tem versões (por exemplo, com ou sem calda), termino a mensagem com a pergunta, como `Bolo de fubá. Versão: `, para o cliente só completar.

Copio o resultado para o `href="..."` do botão. Mantenho o `target="_blank" rel="noopener noreferrer"`: o teste reprova o link sem eles.

## Trocar ou incluir uma foto

1. Preparo a foto: com fundo removido (PNG transparente) ou normal, **até 900 px no lado maior**, no formato **.webp**.
   - Para converter, uso o squoosh.app (roda no navegador e a foto não sai do computador) ou um editor de imagens.
2. Salvo em `public/img/` com **nome novo** (por exemplo `laranja-2.webp`). O nome novo é importante: o navegador dos clientes guarda as fotos por 7 dias e não veria a troca.
3. No bloco do produto, troco o `src="img/..."` e os números `width` e `height` pelo tamanho real da foto nova, em pixels.
4. Foto com fundo removido e o doce inteiro: uso `<div class="produto__foto produto__foto--recorte">`, que mostra o doce inteiro sobre o fundo creme.
   Foto normal ou tirada de perto: uso `<div class="produto__foto">`, que preenche a área da foto e recorta as sobras.
5. Apago a foto antiga de `public/img/` se nenhum outro lugar a usa.
6. O cartão largo (`cartoes--largo`, usado pelas encomendas de Natal até 20/12/2026) continua no `estilo.css` para um próximo produto com vários tamanhos. No celular, a foto dele usa `object-position: 50% 32%`.

## Incluir um produto novo

1. Copio um bloco inteiro, do comentário `<!-- ... -->` até o `</li>`.
2. Colo logo abaixo de outro produto da mesma categoria e troco: comentário, foto, `alt`, nome, descrição, preço, o nome no link do WhatsApp e o texto do `so-leitor`.
3. Na barra de categorias, aumento o número da categoria em `<span class="contador">`.
4. Abro `tests/site.test.js`, acho `assert.equal(produtos.length, 5` e troco o 5 pelo novo total.

## Tirar um produto (por exemplo, um produto sazonal depois do prazo)

1. Apago o bloco inteiro do produto (do comentário até o `</li>` do produto). Se for o único cartão da categoria, apago a seção inteira (`<section id="...">` até o `</section>`) e o atalho dela na barra de categorias, como fiz com as Travessas em 22/12/2026.
2. Se a categoria continua existindo, diminuo o número dela em `<span class="contador">`.
3. Em `tests/site.test.js`, diminuo o número em `assert.equal(produtos.length, 5`.
4. Se o produto é sazonal e vai voltar, guardo o bloco num arquivo de texto à parte.

## Conferir e publicar

1. `npm test` (no PowerShell: `npm.cmd test`). Precisa terminar com `# fail 0`.
2. `npm start`, abro http://localhost:3000, confiro a mudança e clico no botão do WhatsApp do produto.
3. Confiro no modo celular também (no Chrome: F12 e o ícone de celular no canto superior esquerdo).
4. Faço o commit e o push pelo VS Code. O Render publica sozinho em alguns minutos (aba *Events*).
5. Atualizo o histórico de versões no fim do `README.md`.

## Mudar uma cor

No topo de `public/css/estilo.css`, no bloco `:root`, troco o código da cor (por exemplo `--marrom: #5B3A29;`).
Cuido do contraste: texto branco sobre a cor, ou a cor sobre o fundo creme, precisa de no mínimo 4,5:1. Confiro em https://webaim.org/resources/contrastchecker/.
Não apago a linha `color-scheme: only light;` do `:root`, nem a `<meta name="color-scheme" content="only light">` das páginas: são elas que impedem o navegador do celular de escurecer o site sozinho (há um teste que confere isso).
