# Guia de manutenção: como eu mudo preços, textos, fotos e produtos

Tudo o que aparece no site fica no arquivo `public/index.html`, que eu edito no VS Code.
Depois de cada mudança eu rodo os testes, confiro no navegador e só então faço o commit.

## Antes de começar

1. Abro a pasta do projeto no VS Code.
2. Abro `public/index.html`. Os produtos ficam entre os comentários `PRODUTOS` e `RODAPÉ`.
3. Cada produto é um bloco como este (os comentários explicam cada linha):

```html
<!-- Bolo de laranja (a foto foi tirada de perto, então uso a variação produto__foto--cheia) -->
<li class="produto">
  <!-- Círculo com a foto preenchendo tudo. -->
  <div class="produto__foto produto__foto--cheia">
    <!-- Foto com descrição; carrega só quando a pessoa chega perto. -->
    <img src="img/laranja.webp" alt="Bolo de laranja" width="497" height="900" loading="lazy">
  </div>
  <!-- Nome do produto. -->
  <h3>Bolo de laranja</h3>
  <!-- Quantas pessoas serve. -->
  <p class="produto__serve">Serve de 4 a 6 pessoas</p>
  <!-- Preço. -->
  <p class="produto__preco">R$&nbsp;24,90</p>
  <!-- Botão de pedido com a mensagem pronta para este bolo. -->
  <a class="btn btn--contorno" href="https://wa.me/5519999457219?text=Ol%C3%A1%21%20Quero%20pedir%3A%20Bolo%20de%20laranja" target="_blank" rel="noopener noreferrer">
    <svg class="icone" aria-hidden="true"><use href="#i-whatsapp"/></svg>Pedir pelo WhatsApp
  </a>
</li>
```

## Mudar um preço

1. Acho o bloco do produto.
2. Troco o valor em `<p class="produto__preco">R$&nbsp;24,90</p>`.
   - Mantenho o `R$&nbsp;`: é um espaço que não deixa o "R$" se separar do número numa quebra de linha.
   - Uso vírgula e dois centavos, por exemplo `27,90`. O teste reprova outro formato.
3. Se o preço aparece em mais de um lugar (como os dois tamanhos da travessa), troco nos dois.
4. Atualizo também o `<lastmod>` em `public/sitemap.xml` com a data do dia.

## Mudar um texto

- Nome: dentro de `<h3>...</h3>`. Se eu mudo o nome, mudo também o `alt` da foto e o nome no link do WhatsApp (próxima seção).
- Descrição: `<p class="produto__desc">...</p>`. Se o produto não tem descrição, apago a linha inteira.
- Quantas pessoas serve: `<p class="produto__serve">...</p>`.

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
4. Foto com fundo removido e o doce inteiro: uso `<div class="produto__foto">`.
   Foto tirada muito de perto (o doce sai cortado na borda): uso `<div class="produto__foto produto__foto--cheia">`, que recorta em círculo.
5. Apago a foto antiga de `public/img/` se nenhum outro lugar a usa.

## Incluir um produto novo

1. Copio um bloco inteiro, do comentário `<!-- ... -->` até o `</li>`.
2. Colo logo abaixo de outro produto e troco: comentário, foto, `alt`, nome, descrição, "serve", preço e o nome no link do WhatsApp.
3. Abro `tests/site.test.js`, acho `assert.equal(produtos.length, 5` e troco o 5 pelo novo total.

## Tirar um produto (por exemplo, a travessa depois de 20/12/2026)

1. Apago o bloco inteiro do produto (do comentário até o `</li>`).
2. Em `tests/site.test.js`, diminuo o número em `assert.equal(produtos.length, 5`.
3. Se o produto é sazonal e vai voltar, guardo o bloco num arquivo de texto à parte.

## Conferir e publicar

1. `npm test` (no PowerShell: `npm.cmd test`). Precisa terminar com `# fail 0`.
2. `npm start`, abro http://localhost:3000, confiro a mudança e clico no botão do WhatsApp do produto.
3. Confiro no modo celular também (no Chrome: F12 e o ícone de celular no canto superior esquerdo).
4. Faço o commit e o push pelo VS Code. O Render publica sozinho em alguns minutos (aba *Events*).
5. Atualizo o histórico de versões no fim do `README.md`.

## Mudar uma cor

No topo de `public/css/estilo.css`, no bloco `:root`, troco o código da cor (por exemplo `--marrom: #5B3A29;`).
Cuido do contraste: texto branco sobre a cor, ou a cor sobre o fundo creme, precisa de no mínimo 4,5:1. Confiro em https://webaim.org/resources/contrastchecker/.
