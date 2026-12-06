# Guia de manutenção — mudar preços, textos, fotos e produtos

Tudo é feito no arquivo `public/index.html`, num editor de texto (o VS Code serve).
Depois de cada mudança: rode os testes, confira no navegador e só então faça o commit.

## Antes de começar

1. Abra a pasta do projeto no VS Code.
2. Abra `public/index.html`. Os produtos ficam entre os comentários `PRODUTOS` e `RODAPÉ`.
3. Cada produto é um bloco assim:

```html
<!-- Bolo de laranja -->
<li class="produto">
  <div class="produto__foto produto__foto--cheia">
    <img src="img/laranja.webp" alt="Bolo de laranja" width="497" height="900" loading="lazy">
  </div>
  <h3>Bolo de laranja</h3>
  <p class="produto__serve">Serve de 4 a 6 pessoas</p>
  <p class="produto__preco">R$&nbsp;24,90</p>
  <a class="btn btn--contorno" href="https://wa.me/5519999457219?text=Ol%C3%A1%21%20Quero%20pedir%3A%20Bolo%20de%20laranja">
    <svg class="icone" aria-hidden="true"><use href="#i-whatsapp"/></svg>Pedir pelo WhatsApp
  </a>
</li>
```

## Mudar um preço

1. Ache o bloco do produto.
2. Troque o valor em `<p class="produto__preco">R$&nbsp;24,90</p>`.
   - Mantenha o `R$&nbsp;` (é um espaço que não deixa o "R$" separar do número na quebra de linha).
   - Use vírgula e dois centavos: `27,90`.
3. Se o preço também aparece em outro lugar (ex.: os dois tamanhos da travessa), troque lá também.

## Mudar um texto

- Nome: dentro de `<h3>...</h3>`. Se mudar o nome, mude também o `alt` da foto e o nome no link do WhatsApp (abaixo).
- Descrição: `<p class="produto__desc">...</p>`. Se o produto não tiver descrição, apague a linha inteira.
- Quantas pessoas serve: `<p class="produto__serve">...</p>`.

## Mudar o nome no link do WhatsApp

O texto que aparece no WhatsApp do cliente vai codificado no fim do link, depois de `?text=`.
Espaço vira `%20`, "á" vira `%C3%A1`, "ã" vira `%C3%A3`, "ç" vira `%C3%A7`, "é" vira `%C3%A9`, ":" vira `%3A`, "!" vira `%21`.

Jeito mais fácil: no navegador, aperte F12, aba *Console*, e digite (troque o nome):

```js
'https://wa.me/5519999457219?text=' + encodeURIComponent('Olá! Quero pedir: Bolo de chocolate')
```

Copie o resultado para o `href="..."` do botão.

## Trocar ou incluir uma foto

1. Prepare a foto: fundo removido (PNG transparente) ou foto normal, **até 900 px no lado maior**, formato **.webp**.
   - Conversão rápida: sites como squoosh.app (no navegador, a foto não sai do computador) ou o próprio editor de imagens.
2. Salve em `public/img/` com **nome novo** (ex.: `laranja-2.webp`). Nome novo é importante: o navegador dos clientes guarda as fotos por 7 dias e não veria a troca.
3. No bloco do produto, troque o `src="img/..."` e os números `width` e `height` pelo tamanho real da foto nova (em pixels).
4. Foto com fundo removido e o doce inteiro: use `<div class="produto__foto">`.
   Foto tirada muito de perto (o doce sai cortado na borda): use `<div class="produto__foto produto__foto--cheia">`, que recorta em círculo.
5. Apague a foto antiga de `public/img/` se nenhum outro lugar usar.

## Incluir um produto novo

1. Copie um bloco inteiro, do comentário `<!-- ... -->` até o `</li>`.
2. Cole logo abaixo de outro produto e troque: comentário, foto, `alt`, nome, descrição, "serve", preço e o nome no link do WhatsApp.
3. Abra `tests/site.test.js`, ache `assert.equal(produtos.length, 5` e troque o 5 pelo novo total.

## Tirar um produto (ex.: travessa depois de 20/12/2026)

1. Apague o bloco inteiro do produto (do comentário até o `</li>`).
2. Em `tests/site.test.js`, diminua o número em `assert.equal(produtos.length, 5`.
3. Se for sazonal e vai voltar, guarde o bloco num arquivo de texto à parte.

## Conferir e publicar

1. `npm test` (no PowerShell: `npm.cmd test`) → precisa terminar com `# fail 0`.
2. `npm start` → abra http://localhost:3000 → confira a mudança e clique no botão do WhatsApp do produto.
3. Confira no celular também (no Chrome: F12 → ícone de celular no canto superior esquerdo).
4. Commit e push pelo VS Code. O Render publica sozinho em alguns minutos (aba *Events*).
5. Atualize o histórico de versões no fim do `README.md`.

## Mudar uma cor

No topo de `public/css/estilo.css`, em `:root`, troque o código da cor. Ex.: `--marrom: #5B3A29;`.
Atenção ao contraste: texto branco sobre a cor (ou a cor sobre o fundo creme) precisa de contraste mínimo 4,5:1. Dá para conferir em https://webaim.org/resources/contrastchecker/.
