# Contexto do projeto Doces da Jaci (eu entrego este arquivo à IA no início de cada sessão)

> Eu montei este arquivo com base no `modelo-contexto-projeto.md` da base de conhecimento do Spin Educação e mantenho ele atualizado.
> **Nunca** coloco aqui tokens, chaves, conteúdo de `.env`, senhas ou dados pessoais de clientes.
> Campos com `<a preencher>` ainda não foram informados: a IA não deve inventar, deve me perguntar.

## 1. Minhas regras de trabalho

- Responder sempre em **português**.
- **Nunca mentir nem inventar.** Quando não souber, dizer que não sabe. Separar o que foi verificado do que é suposição; antes de afirmar que funciona, conferir (testes, navegador).
- **Não fazer nada sem me pedir permissão antes.**
- **Commit, push, publicação no Render e configuração do domínio são feitos só por mim** (decidido em 06/12/2026). A IA prepara e empacota tudo e me passa as instruções passo a passo, no chat.
- Usar as skills pertinentes (por exemplo frontend-design e render) e me avisar se faltar alguma.
- Não alterar o projeto ou o README sem combinar comigo antes.
- **Toda documentação é escrita em primeira pessoa, como se eu mesmo tivesse redigido.** Todo código é comentado linha a linha, também em primeira pessoa (regra permanente desde 06/12/2026).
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
- Stack: **HTML e CSS puros, sem JavaScript e sem servidor**. Node.js 22 só para os testes e o servidor local (sem dependências). Sem banco, sem meio de pagamento, sem anti-robô (não há formulário).
- Repositório: **GitHub `klebber1/doces-da-jaci`**, branch `main`.
- Hospedagem: **Render, site estático** (`render.yaml`). No ar desde 06/12/2026 em **https://doces-da-jaci.onrender.com**. Deploy automático a cada push na `main`.
- Domínio: **docesdajaci.com.br**, registrado na **Hostinger** e ligado ao Render; no ar desde 06/12/2026 (README, seção 5).
- Testes: `npm test` (20 testes, `tests/site.test.js`). O Render roda os testes no build e não publica se algum falhar.
- Documentação Volere, diagramas e PDFs: `docs/fontes/`, `docs/diagramas/`, `docs/pdf/`; gerador em `ferramentas/documentacao/` (README, seção 10).
- Base reaproveitada: base de conhecimento do Spin Educação (regras de trabalho, checklists, cabeçalhos de segurança, fontes locais, `.gitattributes`, formato de entrega, modelo de documentos). O código Node/Express do Spin **não** foi usado: este site não precisa de servidor.

## 4. Decisões já tomadas

- **Tecnologia: HTML e CSS puros, site estático** (decidi em 06/12/2026, comparando com o Balcão Digital em Next.js e o meu portfólio em HTML puro). Next.js só se o site crescer (painel, muitas páginas, loja).
- Logo: original (selo redondo) e horizontal com dois fouets no centro. Fontes **Lobster** (nome e títulos) e **Lora** (textos). Arquivos em `logos/` dos arquivos do projeto. No topo do site o logo horizontal tem 220 px de altura no computador e 96 px no celular; o selo do rodapé tem 260 px (Revisão 05).
- Cores: creme `#F8D7AE`, creme claro `#FFF3E3`, laranja `#E8804F`, marrom `#5B3A29`, pêssego `#F4B98A`. Para botões e preços uso o laranja escuro `#B85A2C`, porque o `#E8804F` com texto branco não tem contraste suficiente (2,7:1; o mínimo é 4,5:1).
- Estilo: alegre, profissional e clean. Layout **"Vitrine" (A)**, escolhido em 06/12/2026 entre 3 opções (A Vitrine, B Telefone em destaque, C Cardápio). Em 14/12/2026 a seção de produtos virou o cardápio **"Cartões por categoria"** (escolhido entre 3 propostas: Menu de mesa, Cartões por categoria e Editorial).
- Frases: "Feitos com amor para adoçar sua vida!" e "Peça já! Doces à pronta entrega e sob encomenda."
- Produtos e preços (informados em 05 e 06/12/2026):
  - Bolo de fubá com cobertura de goiabada: R$ 24,90, serve de 4 a 6 pessoas.
  - Bolo de cenoura com cobertura de chocolate: R$ 24,90, serve de 4 a 6 pessoas.
  - Bolo de laranja: R$ 24,90, serve de 4 a 6 pessoas.
  - Bolo de limão: R$ 24,90, serve de 4 a 6 pessoas.
  - Travessa de uva (uva verde, creme e cobertura de chocolate meio amargo): 1 litro R$ 70,00 (4 a 6 pessoas), 2 litros R$ 140,00 (10 a 14 pessoas). **Encomendas só até 20/12/2026.**
- Cada botão de pedido abre o WhatsApp em nova aba com a mensagem "Olá! Quero pedir: &lt;nome do doce&gt;".
- Fontes servidas pelo próprio site (sem Google Fonts), para não enviar dados de visitantes a terceiros e permitir uma CSP rígida.
- Fotos: originais tiradas pela confeitaria, fundo removido por IA (modelos `u2net` e `birefnet-general` da biblioteca `rembg`). As fotos de laranja, limão e travessa foram tiradas muito de perto e aparecem recortadas em círculo.
- Documentação no modelo Volere do Spin (aprovada em 06/12/2026): 6 RF, 4 RN, 12 RNF, 4 UC, diagramas 01/03/05/11/13/14/15/16 e documentos 46/47/48/49/55/56. LGPD (35 a 41), 50, 51 e MER não se aplicam.

## 5. Estado em produção (data da conferência)

- **No ar** em https://doces-da-jaci.onrender.com (06/12/2026): página com título e os 5 doces e preços corretos (lida por ferramenta de leitura de páginas).
- Ainda **não conferido** no site publicado: cabeçalhos de segurança, página 404 do Render e abertura do WhatsApp em nova aba.
- Variáveis de ambiente: nenhuma (site estático não usa).
- Conferido em 06/12/2026, no servidor local com os mesmos cabeçalhos do `render.yaml`: `npm test` 20 de 20; Chromium em 1366, 768 e 375 px sem rolagem lateral, fontes carregadas, nenhum bloqueio da CSP, nenhum arquivo faltando; endereço inexistente responde 404 com a página própria.

## 6. Pendências e riscos

1. Domínio no ar (06/12/2026). Falta conferir: cadeado HTTPS, redirecionamento do www e do http para https.
2. Conferir no site publicado: cabeçalhos, página 404, WhatsApp em nova aba.
3. **Travessa de uva com prazo (20/12/2026):** depois dessa data, tirar do site ou trocar o aviso.
4. Fotos de laranja, limão e travessa: refazer com o doce inteiro na foto, se possível.
5. Sem CNPJ, e-mail e redes sociais por enquanto; quando existirem, acrescentar no site e no JSON-LD. Se um dia houver formulário, cadastro ou pagamento, será preciso Política de Privacidade (LGPD).
6. Cadastro de novidades (ideia de 06/12/2026, adiada por mim): botão que abre o WhatsApp (não guarda dados) ou Google Formulários com planilha (exige consentimento e texto de privacidade).
7. Google: depois do domínio, cadastrar o site no Google Search Console e, se quisermos, criar o Perfil da Empresa no Google (Maps).
8. Confirmados em 06/12/2026: titular da Hostinger é o Kleber; GitHub, Render e Hostinger têm verificação em duas etapas; o domínio vence daqui a 1 ano (por volta de dezembro de 2027); o Render avisa por e-mail quando um deploy falha. Ainda `[A CONFIRMAR]`: renovação automática do domínio, se o WhatsApp é Business e tem confirmação em duas etapas, e-mails de recuperação das contas.
9. Imagens ficam 7 dias no cache do navegador (foto trocada precisa de nome novo). O CSS passou a ser conferido a cada visita (`no-cache`) na Revisão 05.

## 7. Próximos passos

1. Eu confiro o domínio no ar (HTTPS e www).
2. Eu publico a Revisão 03 (logo) e a Revisão 04 (documentação).
3. Eu confiro a prévia do link no WhatsApp.

## 8. Documentos entregues

- 06/12/2026, Revisão 01: `entregas/2026-12-06-rev01-site-inicial/` (código completo e documentação).
- 06/12/2026, Revisão 02: `entregas/2026-12-06-rev02-whatsapp-nova-aba/` (WhatsApp em nova aba).
- 06/12/2026, Revisão 03: `entregas/2026-12-06-rev03-logo-legivel/` (logo do topo legível no computador).
- 06/12/2026, Revisão 04: `entregas/2026-12-06-rev04-documentacao-volere/` (documentação Volere, diagramas, PDFs, código comentado).
