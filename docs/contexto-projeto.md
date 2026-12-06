# Contexto do projeto Doces da Jaci (para entregar à IA no início)

> Baseado no `modelo-contexto-projeto.md` da base de conhecimento do Spin Educação.
> Mantenha atualizado. **Nunca** coloque aqui tokens, chaves, conteúdo de `.env`, senhas ou dados pessoais de clientes.
> Campos com `<a preencher>` ainda não foram informados: não invente, pergunte.

## 1. Regras de trabalho

- Responder sempre em **português**.
- **Nunca mentir nem inventar.** Quando não souber, dizer que não sabe. Separar o que foi verificado do que é suposição; antes de afirmar que funciona, conferir (testes, navegador).
- **Não fazer nada sem pedir permissão antes.** Criar repositório, publicar no Render e ligar o domínio só com autorização explícita.
- Instruções **passo a passo, no chat** (não só em arquivos LEIA-ME).
- Usar as skills pertinentes (ex.: frontend-design, render) e avisar se faltar alguma.
- Não alterar o projeto ou o README sem combinar antes.
- Entregas em pasta datada `entregas/AAAA-MM-DD-revNN-<assunto>/`: zip de código (com README) e zip de documentação.
- No Windows: usar `npm.cmd` ou o cmd (o PowerShell bloqueia `npm`).
- **Não fazer commit, push nem publicação** (confirmado pelo Kleber em 06/12/2026). A IA prepara e empacota tudo; o Kleber faz commit e push pelo VS Code e publica no Render. A IA passa as instruções passo a passo.
- Quebra de linha: os arquivos deste projeto usam LF, fixado no `.gitattributes`.

## 2. Pessoas e empresa

- Desenvolvedor / quem cuida do site: Kleber
- Responsável / dona: **Jaciane** (sobrenome `<a preencher>`)
- Empresa: Doces da Jaci. Razão social `<a preencher>`. **CNPJ: ainda não existe** (06/12/2026).
- Contato público: WhatsApp **(19) 99945-7219**. **E-mail e redes sociais: ainda não existem** (06/12/2026).
- Cidade: **Mogi Mirim, São Paulo**. Endereço completo: `<não informado; o site mostra só a cidade>`.

## 3. O projeto

- Objetivo: vitrine de uma página com os doces, fotos e preços; todo pedido vai para o WhatsApp. Sem loja, carrinho, formulário ou pagamento online.
- Stack: **HTML e CSS puros, sem JavaScript e sem servidor**. Node.js 22 só para os testes e o servidor local (sem dependências). Sem banco, sem meio de pagamento, sem anti-robô (não há formulário).
- Repositório: `<a decidir: GitHub ou Bitbucket, novo ou existente>`, branch `main`. A IA `<tem / não tem>` acesso.
- Hospedagem: **Render, site estático** (`render.yaml`, plano gratuito). URL final **https://docesdajaci.com.br/** (domínio já registrado). Deploy automático a cada push na `main` (`autoDeploy: true`). **Ainda não publicado.**
- Testes: `npm test` (20 testes, `tests/site.test.js`). O Render roda os testes no build e não publica se algum falhar.
- Base reaproveitada: base de conhecimento do Spin Educação (regras de trabalho, checklists, cabeçalhos de segurança, fontes locais, `.gitattributes`, formato de entrega). O código Node/Express do Spin **não** foi usado: este site não precisa de servidor.

## 4. Decisões já tomadas

- **Tecnologia: HTML e CSS puros, site estático** (decidido pelo Kleber em 06/12/2026, comparando com o Balcão Digital em Next.js e o portfólio em HTML puro). Next.js só se o site crescer (painel, muitas páginas, loja).
- Logo: original (selo redondo) e horizontal com dois fouets no centro. Fontes **Lobster** (nome e títulos) e **Lora** (textos). Arquivos em `logos/` dos arquivos do projeto.
- Cores: creme `#F8D7AE`, creme claro `#FFF3E3`, laranja `#E8804F`, marrom `#5B3A29`, pêssego `#F4B98A`. Para botões e preços usa-se o laranja escuro `#B85A2C`, porque o `#E8804F` com texto branco não tem contraste suficiente para leitura (2,7:1; o mínimo é 4,5:1).
- Estilo: alegre, profissional e clean. Layout **"Vitrine" (A)**, escolhido em 06/12/2026 entre 3 opções (A Vitrine, B Telefone em destaque, C Cardápio).
- Frases: "Feitos com amor para adoçar sua vida!" e "Peça já! Doces à pronta entrega e sob encomenda."
- Produtos e preços (informados pelo Kleber em 05 e 06/12/2026):
  - Bolo de fubá com cobertura de goiabada: R$ 24,90, serve de 4 a 6 pessoas.
  - Bolo de cenoura com cobertura de chocolate: R$ 24,90, serve de 4 a 6 pessoas.
  - Bolo de laranja: R$ 24,90, serve de 4 a 6 pessoas.
  - Bolo de limão: R$ 24,90, serve de 4 a 6 pessoas.
  - Travessa de uva (uva verde, creme e cobertura de chocolate meio amargo): 1 litro R$ 70,00 (4 a 6 pessoas), 2 litros R$ 140,00 (10 a 14 pessoas). **Encomendas só até 20/12/2026.**
- Cada botão de pedido abre o WhatsApp com a mensagem "Olá! Quero pedir: <nome do doce>".
- Fontes servidas pelo próprio site (sem Google Fonts), para não enviar dados de visitantes a terceiros e permitir uma CSP rígida.
- Fotos: originais tiradas pela confeitaria, fundo removido por IA (modelos `u2net` e `birefnet-general` da biblioteca `rembg`). As fotos de laranja, limão e travessa foram tiradas muito de perto e aparecem recortadas em círculo.

## 5. Estado em produção (data da conferência)

- **Não publicado** (06/12/2026).
- Variáveis de ambiente: nenhuma (site estático não usa).
- Verificado em 06/12/2026, no servidor local com os mesmos cabeçalhos do `render.yaml`:
  - `npm test`: 20 de 20 passando;
  - navegador Chromium em 1366, 768 e 375 px: sem rolagem lateral, fontes carregadas, nenhum bloqueio da CSP, nenhum arquivo faltando;
  - endereço inexistente responde 404 com a página própria (no servidor local).

## 6. Pendências e riscos

1. Decidir o repositório (novo ou existente; GitHub ou Bitbucket). A publicação é feita pelo Kleber.
2. No primeiro deploy, conferir: build com `node --test` funcionando no Render; cabeçalhos na resposta; `404.html` usado pelo Render (não confirmado na documentação do Render).
3. **Travessa de uva com prazo (20/12/2026):** depois dessa data, tirar do site ou trocar o aviso, senão clientes vão pedir algo que não está mais disponível.
4. Fotos de laranja, limão e travessa: refazer com o doce inteiro na foto, se possível.
5. Sem CNPJ, e-mail e redes sociais por enquanto; quando existirem, acrescentar no site e no JSON-LD. Se um dia houver formulário, cadastro ou pagamento, será preciso Política de Privacidade (LGPD); hoje o site não coleta dados.
6. Cadastro de novidades (ideia de 06/12/2026, adiada pelo Kleber): opções discutidas foram botão que abre o WhatsApp (não guarda dados) ou Google Formulários com planilha (exige consentimento e texto de privacidade, LGPD).
7. Google: depois de publicar, cadastrar o site no Google Search Console e, se quiser, criar o Perfil da Empresa no Google (Maps).

## 7. Próximos passos

1. Kleber cria o repositório, faz o primeiro commit e push pelo VS Code.
2. Kleber publica no Render (README, seção 4) e confere os itens da pendência 2.
3. Kleber liga o domínio docesdajaci.com.br (README, seção 5).
4. Conferir a prévia do link no WhatsApp.

## 8. Documentos entregues

- 06/12/2026, Revisão 01: `entregas/2026-12-06-rev01-site-inicial/`
  - `doces-da-jaci-codigo-rev01.zip`: projeto completo com README.
  - `doces-da-jaci-documentacao-rev01.zip`: esta pasta `docs/` e o README.
