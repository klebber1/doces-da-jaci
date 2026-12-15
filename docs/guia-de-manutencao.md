# Guia de manutenção: como eu mudo preços, textos, fotos e produtos

Tudo o que aparece no site fica no arquivo `public/index.html`, que eu edito no VS Code.
Depois de cada mudança eu rodo os testes, confiro no navegador e só então faço o commit.

## Antes de começar

1. Abro a pasta do projeto no VS Code.
2. Abro `public/index.html`. O cardápio fica entre os comentários `PRODUTOS (CARDÁPIO)` e `RODAPÉ`.
   Ele tem a barra de categorias (`<nav class="categorias">`), a categoria Bolos (`id="bolos"`), a categoria Travessas (`id="travessas"`) e o passo a passo "Como pedir".
3. Cada produto é um bloco como este (os comentários explicam cada linha):

```html
<!-- Bolo de laranja (foto tirada de perto: sem a variação recorte, a foto preenche a área inteira) -->
<li class="produto">
  <!-- Foto e etiqueta de preço. -->
  <div class="produto__foto">
    <!-- Foto com descrição. -->
    <img src="img/laranja.webp" alt="Bolo de laranja" width="497" height="900" loading="lazy">
    <!-- Preço. -->
    <p class="produto__preco">R$&nbsp;24,90</p>
  </div>
  <!-- Textos e botão (este produto não tem descrição). -->
  <div class="produto__corpo">
    <!-- Nome do produto. -->
    <h3>Bolo de laranja</h3>
    <!-- Botão de pedido com a mensagem pronta para este bolo. -->
    <a class="btn btn--contorno" href="https://wa.me/5519999457219?text=Ol%C3%A1%21%20Quero%20pedir%3A%20Bolo%20de%20laranja" target="_blank" rel="noopener noreferrer">
      <svg class="icone" aria-hidden="true"><use href="#i-whatsapp"/></svg>Pedir<span class="so-leitor"> bolo de laranja</span>
    </a>
  </div>
</li>
```

A porção dos bolos ("Todos servem de 4 a 6 pessoas.") fica uma vez só, no cabeçalho da categoria (`<div class="categoria__cabeca">`). Se um bolo novo servir outra quantidade, acrescento no bloco dele, logo abaixo do nome, a linha `<p class="produto__desc">Serve de X a Y pessoas.</p>`.

## Mudar um preço

1. Acho o bloco do produto.
2. Troco o valor em `<p class="produto__preco">R$&nbsp;24,90</p>`.
   - Mantenho o `R$&nbsp;`: é um espaço que não deixa o "R$" se separar do número numa quebra de linha.
   - Uso vírgula e dois centavos, por exemplo `27,90`. O teste reprova outro formato.
3. Nas encomendas de Natal (categoria Travessas), o preço aparece em três lugares: na etiqueta da foto (`a partir de ...`) e em cada tamanho (`<p class="opcao__preco">`). Troco em todos.
4. Atualizo também o `<lastmod>` em `public/sitemap.xml` com a data do dia.

## Mudar um texto

- Nome: dentro de `<h3>...</h3>`. Se eu mudo o nome, mudo também o `alt` da foto e o nome no link do WhatsApp (próxima seção).
- Descrição: `<p class="produto__desc">...</p>`. Se o produto não tem descrição, apago a linha inteira.
- Quantas pessoas serve: nos bolos, no cabeçalho da categoria (veja acima); nas encomendas de Natal, em `<p class="opcao__serve">...</p>` de cada tamanho. Os sabores ficam em `<p class="sabor">...</p>`.
- O texto "Pedir" do botão vem acompanhado de `<span class="so-leitor"> nome do doce</span>`, que só o leitor de tela lê. Se eu mudo o nome, mudo também esse trecho.

## Mudar o nome no link do WhatsApp

A mensagem que aparece no WhatsApp do cliente vai codificada no fim do link, depois de `?text=`.
Espaço vira `%20`, "á" vira `%C3%A1`, "ã" vira `%C3%A3`, "ç" vira `%C3%A7`, "é" vira `%C3%A9`, ":" vira `%3A` e "!" vira `%21`.

O jeito mais fácil: no navegador, aperto F12, vou na aba *Console* e digito (trocando o nome):

```js
'https://wa.me/5519999457219?text=' + encodeURIComponent('Olá! Quero pedir: Bolo de chocolate')
```

Copio o resultado para o `href="..."` do botão. Mantenho o `target="_blank" rel="noopener noreferrer"`: o teste reprova o link sem eles.

## Trocar ou incluir uma foto

1. Preparo a foto: com fundo removido (PNG transparente) ou normal, **até 900 px no lado maior**, no formato **.webp**.
   - Para converter, uso o squoosh.app (roda no navegador e a foto não sai do computador) ou um editor de imagens.
2. Salvo em `public/img/` com **nome novo** (por exemplo `laranja-2.webp`). O nome novo é importante: o navegador dos clientes guarda as fotos por 7 dias e não veria a troca.
3. No bloco do produto, troco o `src="img/..."` e os números `width` e `height` pelo tamanho real da foto nova, em pixels.
4. Foto com fundo removido e o doce inteiro: uso `<div class="produto__foto produto__foto--recorte">`, que mostra o doce inteiro sobre o fundo creme.
   Foto normal ou tirada de perto: uso `<div class="produto__foto">`, que preenche a área da foto e recorta as sobras.
5. Apago a foto antiga de `public/img/` se nenhum outro lugar a usa.

## Trocar as imagens do carrossel das encomendas de Natal

O cartão das encomendas de Natal (`<div class="produto__foto carrossel">`) tem três imagens com a classe `carrossel__foto`, que deslizam para o lado a cada 1 segundo, só com CSS.

1. Para trocar uma ilustração pela foto real, sigo os passos de "Trocar ou incluir uma foto" acima e mudo só o `src`, o `width`, o `height` e o `alt` daquela imagem. Tiro a palavra "Ilustração" do `alt` quando a imagem passar a ser uma foto real.
2. A primeira imagem é a que fica parada para quem pediu "reduzir movimento"; por isso ela deve ser sempre uma foto real.
3. O tempo está no `estilo.css`, no bloco "CARROSSEL DAS TRAVESSAS": `animation: carrossel 3s` (ciclo inteiro) e `animation-delay` de 1s e 2s (uma imagem a cada segundo). Se eu mudar o número de imagens, ajusto os três valores e as porcentagens do `@keyframes carrossel`, e atualizo o teste CT17.
4. No celular, o enquadramento fica em `object-position: 50% 32%`, para mostrar a parte de cima da travessa, onde ficam as frutas.

## Incluir um produto novo

1. Copio um bloco inteiro, do comentário `<!-- ... -->` até o `</li>`.
2. Colo logo abaixo de outro produto da mesma categoria e troco: comentário, foto, `alt`, nome, descrição, preço, o nome no link do WhatsApp e o texto do `so-leitor`.
3. Na barra de categorias, aumento o número da categoria em `<span class="contador">`.
4. Abro `tests/site.test.js`, acho `assert.equal(produtos.length, 5` e troco o 5 pelo novo total.

## Tirar um produto (por exemplo, as encomendas de Natal depois de 20/12/2026)

1. Apago o bloco inteiro do produto (do comentário até o `</li>` do produto). No caso das encomendas de Natal, que formam o único cartão da categoria Travessas, apago a seção inteira (`<section id="travessas">` até o `</section>`) e o atalho `<li><a href="#travessas">...</a></li>` da barra de categorias.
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
