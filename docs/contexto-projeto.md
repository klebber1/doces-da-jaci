# Contexto do projeto Doces da Jaci (resumo que eu consulto no início de cada etapa de trabalho)

> Eu montei este arquivo com base num modelo de contexto de projeto que eu já usava num projeto anterior e mantenho ele atualizado.
> **Nunca** coloco aqui tokens, chaves, conteúdo de `.env`, senhas ou dados pessoais de clientes.
> Campos com `<a preencher>` ainda não foram informados: ninguém deve inventar esses dados; quem não souber, me pergunta.

## 1. Minhas regras de trabalho

- Responder sempre em **português**.
- **Nunca mentir nem inventar.** Quando não souber, dizer que não sabe. Separar o que foi verificado do que é suposição; antes de afirmar que funciona, conferir (testes, navegador).
- **Não fazer nada sem me pedir permissão antes.**
- **Commit, push, publicação no Render e configuração do domínio só acontecem com a minha autorização** (decidido em 06/12/2026 e revisto em 14/12/2026). Cada mudança é preparada, testada e empacotada antes de ir para o ar.
- Usar as skills pertinentes (por exemplo frontend-design e render) e me avisar se faltar alguma.
- Não alterar o projeto ou o README sem combinar comigo antes.
- **Toda documentação é escrita em primeira pessoa, como se eu mesmo tivesse redigido.** Desde 27/12/2026, o código leva só os comentários necessários e pertinentes, também em primeira pessoa, para ficar mais leve (antes eu comentava linha a linha).
- Entregas em pasta datada `entregas/AAAA-MM-DD-revNN-<assunto>/`: zip só com os arquivos alterados, zip completo e um `.patch` para conferir.
- No Windows eu uso `npm.cmd` ou o cmd (o PowerShell bloqueia `npm`).
- Quebra de linha: LF, fixada no `.gitattributes`.

## 2. Pessoas e empresa

- Desenvolvedor e responsável pelo site: eu, Kleber Franzotti das Neves.
- Dona da confeitaria: **Jaciane** (sobrenome `<a preencher>`).
- Empresa: Doces da Jaci. Razão social `<a preencher>`. **CNPJ: ainda não existe** (06/12/2026).
- Contato público: WhatsApp **(19) 99945-7219**. **E-mail e redes sociais: ainda não existem** (06/12/2026).
- Cidade: **Mogi Mirim, São Paulo**. Endereço completo: `<não informado; o site mostra só a cidade>`.

## 3. O projeto

- Objetivo: vitrine de uma página com os doces, fotos e preços; todo pedido vai para o WhatsApp. Sem loja, carrinho, formulário ou pagamento online.
- Stack: **HTML e CSS puros, sem servidor; o único JavaScript é o contador GoatCounter (desde a versão 1.4.0)**. Node.js 22 só para a construção (`src/` para `dist/`), os testes e o servidor local (sem dependências no site). Sem banco, sem meio de pagamento, sem anti-robô (não há formulário).
- Repositório: **GitHub `klebber1/doces-da-jaci`**, branch `main`.
- Hospedagem: **Render, site estático** (`render.yaml`). No ar desde 06/12/2026 em **https://doces-da-jaci.onrender.com**. Deploy automático a cada push na `main`.
- Domínio: **docesdajaci.com.br**, registrado na **Hostinger** e ligado ao Render; no ar desde 06/12/2026 (README, seção 5).
- Cardápio: `src/dados/cardapio.json` (desde a versão 1.3.0). O Render constrói o site e publica `dist/`.
- Testes: `npm test` (28 testes, `tests/unidade/`), que o Render roda no build e não publica se algum falhar; `npm run teste:navegador` (9 testes no Chromium com axe-core, só no meu computador).
- Documentação Volere, diagramas e PDFs: `docs/fontes/` e `docs/diagramas/` (os PDFs e PNG gerados ficam fora do Git desde a versão 1.3.0 e vão nas entregas); gerador em `ferramentas/documentacao/` (README, seção 10).
- Base reaproveitada: a base de conhecimento de um projeto que eu fiz antes (regras de trabalho, checklists, cabeçalhos de segurança, fontes locais, `.gitattributes`, formato de entrega, modelo de documentos). O código de servidor daquele projeto **não** foi usado: este site não precisa de servidor.

## 4. Decisões já tomadas

- **Tecnologia: HTML e CSS puros, site estático** (decidi em 06/12/2026, comparando com outro projeto meu em Next.js e um site meu em HTML puro). Next.js só se o site crescer (painel, muitas páginas, loja).
- Logo: desde 27/12/2026 (Revisão 21) o site usa o logo novo do Instagram, que diz "Bolos e Doces da Jaci": o horizontal no topo (`logo-horizontal-v4.png`, com um coração no centro do selo) e o selo completo no rodapé, na página 404 e nos dados para o Google (`logo-selo-v3.png`). O ícone da aba (`favicon-v2.png`) e o do iPhone (`apple-touch-icon-v2.png`) usam o selo sem texto, com o coração, porque em 16 ou 32 px o texto não dá para ler; a imagem de compartilhamento é `og-v2.jpg`. Só o logo diz "Bolos e Doces da Jaci"; os textos do site e o domínio continuam "Doces da Jaci". Antes: logo original (selo redondo) e horizontal com dois fouets no centro. Fontes **Lobster** (nome e títulos) e **Lora** (textos). Arquivos em `logos/` dos arquivos do projeto. No topo do site o logo horizontal tem 220 px de altura no computador e 96 px no celular; o selo do rodapé tem 260 px (Revisão 05).
- Cores: creme `#F8D7AE`, creme claro `#FFF3E3`, laranja `#E8804F`, marrom `#5B3A29`, pêssego `#F4B98A`. Para botões e preços uso o laranja escuro `#B85A2C`, porque o `#E8804F` com texto branco não tem contraste suficiente (2,7:1; o mínimo é 4,5:1).
- Estilo: alegre, profissional e clean. Layout **"Vitrine" (A)**, escolhido em 06/12/2026 entre 3 opções (A Vitrine, B Telefone em destaque, C Cardápio). Em 14/12/2026 a seção de produtos virou o cardápio **"Cartões por categoria"** (escolhido entre 3 propostas: Menu de mesa, Cartões por categoria e Editorial).
- Frases: "Feitos com amor para adoçar sua vida!" e "Peça já! Doces à pronta entrega e sob encomenda."
- Produtos e preços (informados em 05 e 06/12/2026; nomes e descrições dos bolos atualizados em 27/12/2026, Revisão 20):
  - Bolo de fubá ("Simples, com erva-doce ou com calda de goiabada."): R$ 25,00, serve de 4 a 6 pessoas.
  - Bolo de cenoura ("Cobertura de brigadeiro ou casquinha durinha. Também na versão formigueiro."): R$ 25,00, serve de 4 a 6 pessoas.
  - Bolo de laranja ("Com ou sem calda."): R$ 25,00, serve de 4 a 6 pessoas.
  - Bolo mousse de limão ("Com raspas de limão."): R$ 25,00, serve de 4 a 6 pessoas.
  - Bolo de coco gelado (desde a Revisão 15, 22/12/2026): R$ 12,00 a unidade (era R$ 10,00 até a Revisão 16), na categoria própria "Bolo gelado", com a descrição "Super molhadinho e cremoso" (da arte de divulgação da confeitaria). A confeitaria não informou quantas pessoas serve.
  - Encomendas de Natal (Revisões 12 a 14): saíram do site na Revisão 15, depois do prazo de 20/12/2026.
  - Travessas (desde a Revisão 18, 27/12/2026): Travessa de uva ("Uva verde, creme e cobertura de chocolate meio amargo."), Travessa de morango ("Creme e morango por dentro, raspas de chocolate por cima.") e Torta de limão ("Base crocante, mousse cremosa de limão com chantilly e raspas de limão para decorar.", desde a Revisão 21), sob encomenda, a partir de R$ 50,00 (desde a Revisão 19; na Revisão 18 era "sob consulta"), sem tamanhos e sem data limite. Foto da uva: a da travessa de vidro (a da travessa entregue no Natal tem tampa e fita "Feliz Natal").
- Cada botão de pedido abre o WhatsApp em nova aba com a mensagem "Olá! Quero pedir: &lt;nome do doce&gt;". Nos bolos com versões, a mensagem já termina com a pergunta ("Versão: " no fubá e na cenoura, "Com ou sem calda? " na laranja).
- Fontes servidas pelo próprio site (sem Google Fonts), para não enviar dados de visitantes a terceiros e permitir uma CSP rígida.
- Fotos: originais tiradas pela confeitaria, fundo removido digitalmente (modelos `u2net`, `birefnet-general` e, no bolo de coco gelado, `isnet-general-use`, da biblioteca `rembg`). Em 27/12/2026 (Revisão 20) as fotos de laranja e limão foram trocadas por fotos novas, com o prato inteiro e o fundo removido com `isnet-general-use` (`laranja-v2.webp` e `limao-v2.webp`, nomes novos por causa do cache de 7 dias); as antigas, tiradas muito de perto, foram apagadas.
- Documentação no modelo Volere que eu já usava num projeto anterior (aprovada em 06/12/2026): 6 RF, 4 RN, 12 RNF, 4 UC, diagramas 01/03/05/11/13/14/15/16 e documentos 46/47/48/49/55/56. Em 07/12/2026 entraram o DOC-51 (Manual da proprietária) e o DOC-57 (Plano de testes). LGPD (35 a 41), 50 e MER não se aplicam. Os DOC-46 (backup), DOC-47 (continuidade), DOC-48 (monitoramento), DOC-49 (inventário de contas) e DOC-51 (manual da proprietária) têm dados das contas e, desde 28/12/2026, ficam fora do repositório, guardados com a documentação privada do projeto. A cada revisão eu entrego a documentação inteira em PDF, num zip separado.

## 5. Estado em produção (data da conferência)

- **No ar** em https://doces-da-jaci.onrender.com (06/12/2026): página com título e os 5 doces e preços corretos (lida por ferramenta de leitura de páginas).
- Conferido em 07/12/2026 no site publicado, com o MDN HTTP Observatory: cabeçalhos de segurança (CSP, HSTS, nosniff, X-Frame-Options, Referrer-Policy, COOP), nenhum cookie e redirecionamento de http para https. Todos os itens passaram; segui a única recomendação (`default-src 'none'`) na Revisão 06, que ainda não foi publicada.
- Ainda **não conferido** no site publicado: página 404 do Render e abertura do WhatsApp em nova aba.
- Variáveis de ambiente: nenhuma (site estático não usa).
- Conferido em 06/12/2026, no servidor local com os mesmos cabeçalhos do `render.yaml`: `npm test` 20 de 20; Chromium em 1366, 768 e 375 px sem rolagem lateral, fontes carregadas, nenhum bloqueio da CSP, nenhum arquivo faltando; endereço inexistente responde 404 com a página própria.

## 6. Pendências e riscos

1. Domínio no ar (06/12/2026). O redirecionamento de http para https foi conferido em 07/12/2026 (Observatory). Falta conferir o redirecionamento do www.
2. Conferir no site publicado: página 404 e WhatsApp em nova aba. Os cabeçalhos foram conferidos em 07/12/2026, com a Revisão 05 no ar.
3. **Encomendas de Natal:** retiradas em 22/12/2026 (Revisão 15).
4. Fotos de laranja e limão: refazer com o doce inteiro na foto, se possível.
5. Sem CNPJ, e-mail e redes sociais por enquanto; quando existirem, acrescentar no site e no JSON-LD. Se um dia houver formulário, cadastro ou pagamento, será preciso Política de Privacidade (LGPD).
6. Cadastro de novidades (ideia de 06/12/2026, adiada por mim): botão que abre o WhatsApp (não guarda dados) ou Google Formulários com planilha (exige consentimento e texto de privacidade).
7. Google: depois do domínio, cadastrar o site no Google Search Console e, se quisermos, criar o Perfil da Empresa no Google (Maps).
8. Os dados das contas (titulares, verificação em duas etapas, vencimento do domínio e e-mails de recuperação) ficam nos documentos privados, fora do repositório (desde 28/12/2026).
9. Imagens ficam 7 dias no cache do navegador (foto trocada precisa de nome novo). O CSS passou a ser conferido a cada visita (`no-cache`) na Revisão 05.

## 7. Próximos passos

1. Em 28/12/2026 enviei a versão 1.5.3 (Revisão 30): foto nova do bolo de coco gelado (`coco-gelado-v2.webp`). Antes, no mesmo dia, a versão 1.5.2 (Revisão 29): arquivo de ícones com nome novo (`icones-v2.svg`), para o ícone do Instagram aparecer para quem já tinha visitado o site, e rodapé com Instagram, e-mail, Facebook e TikTok (estes dois "Em breve"). Antes, no mesmo dia, a versão 1.5.1 (Revisão 28): taxa de entrega "a consultar pelo WhatsApp, informada antes de fechar o pedido" (sem valor definido; o Decreto 7.962/2013 pede informar as despesas de entrega, e a confeitaria passa a taxa antes de confirmar). Antes, no mesmo dia, a versão 1.5.0 (Revisão 27): informações de entrega, retirada, horário e pagamento em "Como pedir" e ícone do Instagram no rodapé. Antes, no mesmo dia, a versão 1.4.2 (Revisão 26), só de documentação: tirei os nomes de outros projetos. Antes, no mesmo dia, a versão 1.4.1 (Revisão 25), só de documentação: os DOC-46, 47, 48, 49 e 51 saíram do repositório. Antes, no mesmo dia, a versão 1.4.0 (Revisão 24): contador de visitas e de cliques no WhatsApp (GoatCounter, sem cookies, conta `docesdajaci`) e o aviso de privacidade (`privacidade.html`), com a responsável Jaciane Nunes Souza Franzotti, o contato bolosedocesdajaci@gmail.com e a guarda de 12 meses dos dados dos pedidos. Antes, no mesmo dia, a versão 1.3.1 (Revisão 23): fotos maiores dos bolos de fubá, laranja e limão, que estão em suportes altos e apareciam pequenos (opção `"ampliar"` no cardápio). Antes, no mesmo dia, a versão 1.3.0 (Revisão 22): reorganização depois da varredura de 27/12/2026, sem mudar textos, fotos nem links. Código-fonte em `src/`, cardápio em `src/dados/cardapio.json`, site construído em `dist/` sem comentários, CSS em partes, testes no navegador com axe-core, correções de celular deitado e de acessibilidade, CSP sem `data:`, PDFs fora do Git e redirecionamento das imagens antigas. Antes, em 27/12/2026, a versão 1.2.12 (Revisão 21): logo novo "Bolos e Doces da Jaci" no topo, no rodapé, na página 404, nos ícones e na imagem de compartilhamento (os arquivos do logo antigo foram apagados), e a descrição nova da torta de limão. Antes, no mesmo dia, a versão 1.2.11 (Revisão 20): fotos novas dos bolos de laranja e de limão e novos nomes e descrições dos quatro bolos ("Bolo mousse de limão" no lugar de "Bolo de limão"), com a mensagem do WhatsApp perguntando a versão. Antes, no mesmo dia, a versão 1.2.10 (Revisão 19): as travessas passaram a mostrar "a partir de R$ 50,00" junto da foto, no lugar de "Sob consulta", e o botão passou a "Encomendar". Antes, no mesmo dia, a versão 1.2.9 (Revisão 18): categoria Travessas com a travessa de uva, a travessa de morango e a torta de limão, só por encomenda e com preço sob consulta. Antes, no mesmo dia, a versão 1.2.8 (Revisão 17): os quatro bolos passaram de R$ 24,90 para R$ 25,00, e o bolo de coco gelado, de R$ 10,00 para R$ 12,00 a unidade. Antes, em 22/12/2026, a versão 1.2.7 (Revisão 16): a borda de baixo dos botões da barra de categorias não aparece mais cortada (folga de `.25rem` na lista). Antes, no mesmo dia, a versão 1.2.6 (Revisão 15): tirei as encomendas de Natal (categoria Travessas) e incluí o bolo de coco gelado, R$ 10,00 a unidade, na categoria Bolo gelado. Antes, em 15/12/2026, a versão 1.2.5 (Revisão 14): tirei o carrossel e o cartão das encomendas de Natal voltou a ter só a foto da travessa de uva, com o enquadramento mais alto no celular para as uvas aparecerem. Antes, a versão 1.2.4 (Revisão 13): carrossel no cartão das encomendas de Natal. Antes, a versão 1.2.3 (Revisão 12): encomendas de Natal na categoria Travessas. Antes, também em 15/12/2026, a versão 1.2.2 (Revisão 11): o site fica sempre claro (`color-scheme: only light`), sobre a 1.2.1 (Revisão 10). Limite conhecido: o modo escuro do Samsung Internet pode ignorar a declaração.
2. Rodo o MDN HTTP Observatory de novo, para confirmar o `default-src 'none'` no ar.
3. Eu confiro o redirecionamento do www e o certificado (Qualys SSL Labs).
4. Eu confiro a prévia do link no WhatsApp.
5. Confirmar com a confeitaria quantas pessoas o bolo de coco gelado serve, se ela quiser mostrar no site.

## 8. Documentos entregues

- 06/12/2026, Revisão 01: `entregas/2026-12-06-rev01-site-inicial/` (código completo e documentação).
- 06/12/2026, Revisão 02: `entregas/2026-12-06-rev02-whatsapp-nova-aba/` (WhatsApp em nova aba).
- 06/12/2026, Revisão 03: `entregas/2026-12-06-rev03-logo-legivel/` (logo do topo legível no computador).
- 06/12/2026, Revisão 04: `entregas/2026-12-06-rev04-documentacao-volere/` (documentação Volere, diagramas, PDFs, código comentado).
- 06/12/2026, Revisão 05: `entregas/2026-12-06-rev05-logos-maiores/` (logos maiores e CSS conferido a cada visita).
- 07/12/2026, Revisão 06: `entregas/2026-12-07-rev06-csp-default-none/` (CSP bloqueia tudo por padrão, recomendação do MDN HTTP Observatory).
- 07/12/2026, Revisão 07: `entregas/2026-12-07-rev07-plano-de-testes-e-manual/` (Plano de testes DOC-57, Manual da proprietária DOC-51 e toda a documentação em PDF).
- 07/12/2026, Revisão 08: `entregas/2026-12-07-rev08-correcoes-documentacao/` (correções de divergências na documentação; inclui as Revisões 06 e 07).
- 14/12/2026, Revisão 09: `entregas/2026-12-14-rev09-cardapio-por-categorias/` (cardápio "Cartões por categoria", escolhido entre 3 propostas em `cardapio-layouts/`).
- 14/12/2026, Revisão 10: `entregas/2026-12-14-rev10-publicacao-rev06-a-rev08/` (Revisões 06 a 08 publicadas sobre a 09, sem mudar o layout).
- 15/12/2026, Revisão 11: `entregas/2026-12-15-rev11-tema-claro/` (site sempre claro, `color-scheme: only light`, sem mudar o layout).
- 15/12/2026, Revisão 12: `entregas/2026-12-15-rev12-encomendas-de-natal/` (encomendas de Natal na categoria Travessas).
- 15/12/2026, Revisão 13: `entregas/2026-12-15-rev13-carrossel-das-travessas/` (carrossel das encomendas de Natal).
- 15/12/2026, Revisão 14: `entregas/2026-12-15-rev14-sem-carrossel/` (carrossel retirado; só a foto da travessa de uva).
- 22/12/2026, Revisão 15: `entregas/2026-12-22-rev15-bolo-de-coco-gelado/` (encomendas de Natal retiradas; bolo de coco gelado).
- 22/12/2026, Revisão 16: `entregas/2026-12-22-rev16-barra-de-categorias/` (borda dos botões da barra de categorias).
- 27/12/2026, Revisão 17: `entregas/2026-12-27-rev17-novos-precos/` (bolos a R$ 25,00 e bolo de coco gelado a R$ 12,00).
- 27/12/2026, Revisão 18: `entregas/2026-12-27-rev18-travessas-sob-consulta/` (travessas só por encomenda, preço sob consulta).
- 27/12/2026, Revisão 19: `entregas/2026-12-27-rev19-travessas-a-partir-de-50/` (travessas a partir de R$ 50,00).
- 27/12/2026, Revisão 20: `entregas/2026-12-27-rev20-fotos-e-textos-dos-bolos/` (fotos novas de laranja e limão; nomes e descrições dos bolos).
- 27/12/2026, Revisão 21: `entregas/2026-12-27-rev21-logo-novo/` (logo novo "Bolos e Doces da Jaci"; descrição da torta de limão).
- 28/12/2026, Revisão 22: `entregas/2026-12-28-rev22-reorganizacao/` (nova estrutura de pastas, correções da varredura, PDFs fora do Git). Cópia dos PDFs e diagramas da versão 1.2.12 em `entregas/2026-12-27-arquivo-docs-pdf-v1.2.12/`.
