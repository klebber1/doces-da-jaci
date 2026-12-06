# Checklists

## Antes de cada commit

- [ ] `npm test` com **0 falhas** (PowerShell: `npm.cmd test`)
- [ ] Conferido no navegador com `npm start` (computador e modo celular do F12)
- [ ] Botão do WhatsApp do produto alterado abre a conversa com o nome certo
- [ ] Foto nova com nome novo, em `.webp`, até 900 px, com `width` e `height` corretos
- [ ] Nenhum `.env`, zip ou arquivo pessoal na lista de arquivos do commit
- [ ] Histórico de versões do `README.md` atualizado

## Primeira publicação no Render

- [ ] Repositório com branch `main`; conta do Render enxerga o repositório
- [ ] Render → New → Blueprint → repositório (usa o `render.yaml`)
- [ ] Build passou (testes rodaram no log do Render)
- [ ] Site abre no endereço `.onrender.com`
- [ ] F12 → Rede: cabeçalhos de segurança presentes (ver `docs/seguranca.md`)
- [ ] F12 → Console: nenhum bloqueio de "Content Security Policy"
- [ ] Endereço inexistente (ex.: `/teste`) mostra a página "Esta página não existe"
- [ ] Os 5 botões de produto e os 4 botões gerais abrem o WhatsApp certo
- [ ] Conferido num celular de verdade

## Ligar o domínio

- [ ] Domínio adicionado no Render (Settings → Custom Domains)
- [ ] Registros DNS criados no painel onde o domínio foi registrado, exatamente como o Render indicou
- [ ] Certificado HTTPS emitido (cadeado no navegador)
- [ ] `http://docesdajaci.com.br` redireciona para `https://`
- [ ] Prévia do link no WhatsApp mostra o logo e o título
- [ ] Cadastro no Google Search Console e envio do `sitemap.xml` (opcional, recomendado)

## Datas a lembrar

- [ ] **20/12/2026:** fim das encomendas da travessa de uva → tirar do site ou mudar o aviso
- [ ] A cada mudança de cardápio: atualizar o `<lastmod>` em `public/sitemap.xml`
- [ ] A cada 6 meses: conferir se o site abre, se o WhatsApp continua o mesmo e se os preços estão certos
