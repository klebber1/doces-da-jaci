---
rotulo: DOC-57
---
# Plano de Testes

<p class="subtitulo">Como eu provo que o site funciona e está seguro</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Documento | DOC-57 – Plano de Testes |
| Versão / Situação | 1.12 / Em vigor (aprovado por Kleber Franzotti das Neves em 28/12/2026) |
| Data de elaboração | 07/12/2026 |
| Proprietária | Doces da Jaci – Jaciane (a empresa ainda não tem CNPJ) |
| Elaboração | Kleber Franzotti das Neves |
| Classificação | Interno |

> **Como ler.** Eu marquei como **Situação atual** o que já existe e já rodei, e como **Proposta** o que eu planejei e ainda vou pôr em prática. **[A DEFINIR]** depende de decisão minha ou da confeitaria. O modelo que eu reaproveitei não tem um plano de testes numerado, por isso eu usei o número 57, o seguinte ao último documento do modelo (DOC-56).

## 1. Objetivo

Eu escrevi este plano para deixar registrado **o que eu testo, como, quando e com qual resultado**. Assim fica claro que o site não foi só construído, mas também conferido, tanto no funcionamento quanto na segurança.

## 2. Referências que eu segui

| Referência | Para que eu usei |
|---|---|
| ISTQB Certified Tester Foundation Level (CTFL) v4.0 | Níveis de teste (componente, integração, sistema, aceitação) e tipos (funcional, não funcional, caixa-preta, caixa-branca, confirmação e regressão) |
| OWASP Web Security Testing Guide (WSTG), capítulo 4.2 | Testes de configuração e publicação: HSTS, CSP, outros cabeçalhos, métodos HTTP, arquivos esquecidos e *subdomain takeover* |
| OWASP Top 10 2025 | Lista de riscos. Para um site estático sem login, sem banco e sem formulário, os que importam são A02 (configuração), A03 (cadeia de suprimentos) e A04 (criptografia/HTTPS) |
| MDN HTTP Observatory (Mozilla) | Verificação dos cabeçalhos de segurança no site publicado |
| Qualys SSL Labs | Verificação do certificado e da configuração do HTTPS |
| W3C WCAG 2.2, critérios 1.4.3 e 1.4.11 | Contraste mínimo de texto (4,5:1) e de componentes (3:1) |

## 3. Escopo

**Dentro do escopo:** as páginas `index.html` e `404.html`, o CSS, as imagens, as fontes, o `render.yaml` (cabeçalhos e cache), os links do WhatsApp, o domínio e o HTTPS.

**Fora do escopo:** o funcionamento interno do WhatsApp, do Render, do GitHub e da Hostinger. Eu confio nesses serviços e só confiro o que depende da minha configuração.

## 4. Níveis e tipos de teste

| Nível (ISTQB) | O que é no meu site | Ferramenta | Situação |
|---|---|---|---|
| Componente | O site construído em `dist/`, arquivo por arquivo: HTML, CSS, `render.yaml`, `robots.txt`, `sitemap.xml`, e a própria construção (`cardapio.json`) | `node --test tests/unidade/*.test.js` (28 testes) | Situação atual |
| Sistema | O site inteiro aberto num navegador, com os mesmos cabeçalhos do Render, em 6 tamanhos de tela | `npm run teste:navegador` (Playwright e axe-core, 9 testes), mais o roteiro manual | Situação atual (desde a versão 1.3.0) |
| Integração de sistemas | O link abre o WhatsApp; a prévia do link aparece; o domínio aponta para o Render | Aparelho de verdade e ferramentas externas | Situação atual (manual) |
| Aceitação | A confeitaria confere textos, preços e fotos num celular | Roteiro da seção 8 | Proposta |

**Regressão:** os 28 testes de componente rodam sozinhos a cada push, no build do Render, logo depois da construção. Os 9 testes no navegador rodam no meu computador antes do commit, quando a mudança mexe no layout. Se um falhar, o Render não publica e o site antigo continua no ar (RNF005).
**Confirmação:** depois de cada correção, eu rodo de novo o teste que tinha falhado e confiro no navegador o ponto corrigido.

## 5. Testes automáticos (componente e regressão)

| ID | Teste (nome no arquivo de testes) | Requisitos |
|---|---|---|
| CT01 | arquivos obrigatórios existem | RF001, RF004 |
| CT02 | todo arquivo citado existe (index e 404) | RF001, RF004 |
| CT03 | sem `<style>` nem `style="..."` (index e 404) | RNF002 |
| CT04 | só o script do contador, na página inicial, sem código dentro de `<script>`; nenhum script na 404 e no aviso de privacidade (desde a Revisão 24) | RNF002 |
| CT05 | toda imagem tem alt, largura e altura (index e 404) | RNF008, RNF004 |
| CT06 | nada carregado de outro site (index e 404) | RNF003, RNF009 |
| CT07 | idioma, título, descrição, canonical e Open Graph | RF005 |
| CT08 | dados estruturados (JSON-LD) são JSON válido | RF005 |
| CT09 | todos os links de WhatsApp vão para o número certo | RF002, RF003, RN02 |
| CT10 | cada produto tem foto, nome, preço em reais (nas travessas, "a partir de R$ 00,00") e botão de pedido; são 8 produtos | RF001, RN01 |
| CT11 | cabeçalhos de segurança presentes, com `default-src 'none'`, `script-src 'self'` (sem `unsafe-inline` nem `unsafe-eval`), `connect-src` só para a conta do contador e `frame-ancestors 'none'` | RNF001, RNF002, RNF011 |
| CT12 | fontes locais e sem endereços externos | RNF003 |
| CT13 | `robots.txt` e `sitemap.xml` apontam para o domínio | RF005 |
| CT14 | nenhum segredo nem `.env` no projeto publicado | RNF009 |
| CT15 | imagens mantêm a proporção (`height: auto`) | RNF007 |
| CT16 | tema claro: `color-scheme: only light` nas duas páginas e no `:root` do CSS | RNF007 |
| CT17 | construção: `dist/` sem comentários no HTML, no CSS e no SVG, marcas do cardápio trocadas e CSS junto | RNF004, RNF012 |
| CT18 | construção: mensagem do WhatsApp codificada como antes, preço no formato "R$ 25,00" e texto do cardápio sem virar código | RF002, RN01 |
| CT19 | construção: atalhos, contadores e seções batem com o `cardapio.json` | RF001 |
| CT20 | construção: `sitemap.xml` com a data do dia | RF005 |
| CT21 | `cardapio.json` válido e completo (foto existente, preço maior que zero, número do WhatsApp) | RF001, RN01 |
| CT22 | acessibilidade: o celular não esconde o nome do botão do WhatsApp do topo | RNF008 |
| CT23 | `render.yaml`: cada endereço antigo de imagem redireciona para um arquivo que existe | RF005, RNF004 |
| CT24 | contador: `goatcounter-v5.js` igual ao original (SHA-384) e um nome de clique único em cada um dos 12 botões do WhatsApp | RNF002, RNF009 |
| CT25 | aviso de privacidade publicado, ligado no rodapé e no sitemap | RNF009, RN04 |
| CT26 | ícone do Instagram no rodapé: endereço certo, nova aba, `noopener noreferrer` e nome no contador | RF002, RNF009 |
| CT27 | "Como pedir": entrega (Mogi Mirim e Mogi Guaçu), retirada no Jd. Silvania, taxa de entrega "a consultar pelo WhatsApp", horário de atendimento e pagamento | RF001 |
| CT28 | ícones: todo `<use>` aponta para um ícone que existe, e o `icones-v2.svg` não muda sem trocar de nome (cache de 7 dias) | RNF004, RF002 |
| CT29 | rodapé: link de e-mail com nome no contador; Facebook e TikTok sem link e com "Em breve" | RF002, RNF005 |

Os testes de CT02 a CT06 rodam uma vez para cada página, por isso o total é 28.

### Testes no navegador (`tests/navegador/navegador.js`)

| ID | Teste | Requisitos |
|---|---|---|
| CN01 a CN06 | Em 320 x 568, 390 x 844, 844 x 390, 740 x 360, 1280 x 800 e 2560 x 1440: sem rolagem lateral, depois de rolar até o fim (as fotos de baixo carregam só quando aparecem), todas as fotos carregadas, nenhum erro no console (inclusive bloqueio da CSP), botão do topo com nome, axe-core sem falhas WCAG 2.0, 2.1 e 2.2 A e AA. Nos dois celulares deitados, logo com até 80 px de altura e foto do destaque dentro da tela | RNF002, RNF007, RNF008 |
| CN07 | Teclado: o primeiro Tab mostra "Pular para o cardápio" e o Enter leva ao cardápio | RNF008 |
| CN08 | Links: toda âncora tem destino, todo endereço interno responde 200, todo link do WhatsApp vai para o número certo em nova aba com `noopener` | RF002, RF003 |
| CN09 | Página 404 sem erros no console e sem falhas no axe-core | RF004, RNF008 |
| CN10 | Aviso de privacidade sem erros no console, sem falhas no axe-core e sem rolagem lateral | RNF009, RNF008 |
| CN11 | Site servido como https://docesdajaci.com.br: a visita e o clique no botão do fubá vão para o contador, sem cookies e sem nada guardado no navegador, e sem bloqueio da CSP | RNF009, RN04, RNF002 |
| CN12 | Com o contador bloqueado (como faz um bloqueador de anúncios), o WhatsApp abre e nada é enviado | RF002, RN04 |

## 6. Testes de segurança

| ID | O que eu verifico | Como | Referência | Situação |
|---|---|---|---|---|
| CS01 | Cabeçalhos no site publicado (CSP, HSTS, nosniff, X-Frame-Options, Referrer-Policy, COOP), cookies e redirecionamento para HTTPS | MDN HTTP Observatory em docesdajaci.com.br | WSTG 4.2.7, 4.2.12, 4.2.14 | Situação atual |
| CS02 | Certificado válido, versões de TLS e cifras | Qualys SSL Labs em docesdajaci.com.br | WSTG 4.9; Top 10 A04 | Proposta |
| CS03 | Nenhum arquivo esquecido em `dist/` (`.zip`, `.bak`, `.md`, `.yaml`, `.env`) | O CT14 cobre `.env`, o cardápio em JSON e as partes do CSS. Como `dist/` é gerada só com o que a construção copia, o risco ficou menor | WSTG 4.2.4 | Situação atual (parcial) |
| CS04 | Nenhum registro DNS antigo apontando para serviço desativado | Leitura da zona DNS na Hostinger | WSTG 4.2.10 | Proposta |
| CS05 | O servidor só responde a GET e HEAD | `curl -X OPTIONS` e `curl -X POST` no endereço do site | WSTG 4.2.6 | Proposta |
| CS06 | Dependências das ferramentas de documentação sem vulnerabilidade conhecida | `npm audit` em `ferramentas/documentacao`, agora com `package-lock.json` (o site em si não tem dependências) | Top 10 A03 | Situação atual: 2 alertas de gravidade baixa no `katex`, usado pelo `mermaid` 11; a correção exige o `mermaid` 13 e não vai para o site |
| CS07 | Verificação em duas etapas nas contas | Painel de cada serviço (GitHub, Render, Hostinger) | DOC-49 (documentação privada) | Situação atual (confirmado em 06/12/2026) |

## 7. Testes de funcionalidade (sistema e integração)

| ID | Passo | Resultado esperado | Situação |
|---|---|---|---|
| CF01 | Abrir o site em 1366 px, 768 px e 375 px | Sem rolagem lateral; fontes e imagens carregadas | Situação atual (manual) |
| CF02 | Abrir o console do navegador (F12) | Nenhum bloqueio de "Content Security Policy" | Situação atual (manual) |
| CF03 | Clicar em cada um dos 5 botões de produto | O WhatsApp abre com "Olá! Quero pedir: <nome do doce>", em nova aba no computador | Situação atual (manual) |
| CF04 | Clicar nos 4 botões gerais (topo, destaque, rodapé, flutuante no celular) | O WhatsApp abre no número (19) 99945-7219 | Situação atual (manual) |
| CF05 | Abrir um endereço inexistente (por exemplo `/teste`) | Página "Esta página não existe", com código 404 | Situação atual (manual) |
| CF06 | Compartilhar o link do site numa conversa do WhatsApp | A prévia mostra o logo e o título | Proposta (num celular de verdade) |
| CF07 | Abrir `www.docesdajaci.com.br` | Redireciona para `docesdajaci.com.br` | Proposta |
| CF08 | Automatizar CF01 a CF05 com o Playwright | Os mesmos resultados, sem depender de conferência manual | Situação atual: CN01 a CN09, desde a versão 1.3.0. O clique que abre o WhatsApp de verdade continua manual |
| CF09 | Abrir o site com o modo escuro automático do navegador ligado | O fundo continua creme e os textos continuam marrons | Situação atual (Chromium com escurecimento forçado, 15/12/2026). Samsung Internet: pode ignorar a declaração |

## 8. Roteiro de aceitação (para a confeitaria)

A cada versão nova, a Jaciane ou eu conferimos num celular de verdade:

1. O site abre por docesdajaci.com.br, com o cadeado.
2. Os nomes, as descrições, as porções e os preços estão certos (RN01).
3. As fotos são dos doces certos.
4. Cada botão "Pedir pelo WhatsApp" abre a conversa com o nome do doce certo.
5. Os avisos de prazo estão em dia (RN03). Desde 22/12/2026 não há produto com prazo no site.

## 9. Critérios de entrada e de saída

- **Entrada:** a mudança tem os comentários pertinentes, em primeira pessoa (DOC-55), e o histórico do `README.md` está atualizado.
- **Saída, antes do commit:** 28 de 28 testes de componente aprovados; se a mudança mexe no layout, 9 de 9 testes no navegador; e o clique no WhatsApp conferido no servidor local.
- **Saída, depois da publicação:** CS01 sem nenhum item reprovado, sempre que o `render.yaml` mudar.
- **Defeito encontrado:** eu corrijo, faço o teste de confirmação e registro no histórico do `README.md`.

## 10. Registro de execuções

| Data | O que foi rodado | Ambiente | Resultado |
|---|---|---|---|
| 06/12/2026 | CT01 a CT15 (20 testes) | Local e build do Render | 20 aprovados, 0 falhas |
| 06/12/2026 | CF01, CF02 e CF05 | Chromium no servidor local, com os cabeçalhos do `render.yaml` | Aprovado |
| 07/12/2026 | CS01 (MDN HTTP Observatory) | docesdajaci.com.br, com a Revisão 05 no ar | Todos os itens aprovados, sem desconto. Recomendação: `default-src 'none'` |
| 07/12/2026 | CT01 a CT15 depois da troca para `default-src 'none'` (Revisão 06) | Local | 20 aprovados, 0 falhas |
| 07/12/2026 | CF01, CF02 e CF05 com `default-src 'none'` | Chromium no servidor local, 1366 px e 375 px | Aprovado: nenhum bloqueio, fontes e imagens carregadas, 404 com página própria |
| 15/12/2026 | CT01 a CT16 (21 testes), Revisão 11 | Local | 21 aprovados, 0 falhas |
| 15/12/2026 | CF09: Chromium com escurecimento forçado (`forceDarkModeEnabled`), 390 px | Arquivo local, antes e depois da Revisão 11 | Antes: fundo marrom escuro. Depois: fundo creme. Aprovado |
| 15/12/2026 | CT01 a CT17 (22 testes), Revisão 13 | Local | 22 aprovados, 0 falhas |
| 15/12/2026 | Carrossel no Chromium (1280 px e 390 px) e com `reducedMotion: reduce` | Servidor local, com os cabeçalhos do `render.yaml` | Imagens deslizam a cada 1 segundo; com "reduzir movimento", fica parado na foto da uva. Aprovado |
| 15/12/2026 | CT01 a CT16 (21 testes), Revisão 14 (carrossel retirado) | Local | 21 aprovados, 0 falhas |
| 27/12/2026 | CT01 a CT23 (28 testes), Revisão 22 | Local e cópia limpa do projeto com o mesmo comando do Render | 28 aprovados, 0 falhas |
| 27/12/2026 | CN01 a CN09 (9 testes), Revisão 22 | Chromium no servidor local | 9 aprovados. No site anterior (1.2.12), o axe-core reprovou o botão do topo no celular (link-name) |
| 28/12/2026 | CT01 a CT25 (35 testes) e CN01 a CN12 (12 testes), Revisão 24 | Local, Chromium no servidor local | 35 e 12 aprovados, 0 falhas |
| 28/12/2026 | CT01 a CT27 (37 testes) e CN01 a CN12 (12 testes), Revisão 27 | Local, Chromium no servidor local | 37 e 12 aprovados, 0 falhas |
| 28/12/2026 | CT01 a CT29 (39 testes) e CN01 a CN12 (12 testes), Revisão 29 | Local, Chromium no servidor local | 39 e 12 aprovados, 0 falhas |
| __/__/____ | CS01 depois de publicar a Revisão 06 |  |  |

## Histórico de revisões

| Versão | Data | Responsável | Descrição |
|---|---|---|---|
| 1.0 | 07/12/2026 | Kleber Franzotti das Neves | Primeira versão (Revisão 07 do projeto) |
| 1.1 | 07/12/2026 | Kleber Franzotti das Neves | Documento aprovado e em vigor (Revisão 08); as propostas continuam marcadas como Proposta até serem implantadas |
| 1.2 | 15/12/2026 | Kleber Franzotti das Neves | CT16 e CF09 (site sempre claro, Revisão 11); total de 21 testes |
| 1.3 | 15/12/2026 | Kleber Franzotti das Neves | Prazo de 20/12/2026 passou a valer para as encomendas de Natal (Revisão 12) |
| 1.4 | 15/12/2026 | Kleber Franzotti das Neves | CT17 (carrossel das encomendas de Natal, Revisão 13); total de 22 testes |
| 1.5 | 15/12/2026 | Kleber Franzotti das Neves | CT17 retirado com o carrossel (Revisão 14); total de 21 testes |
| 1.6 | 22/12/2026 | Kleber Franzotti das Neves | Encomendas de Natal retiradas e bolo de coco gelado incluído (Revisão 15); total de 21 testes |
| 1.7 | 27/12/2026 | Kleber Franzotti das Neves | CT10 passa a contar 8 produtos e aceita "Sob consulta" no lugar do preço (Revisão 18); total de 21 testes |
| 1.8 | 27/12/2026 | Kleber Franzotti das Neves | CT10 volta a exigir valor em reais em todos os produtos (Revisão 19); total de 21 testes |
| 1.9 | 28/12/2026 | Kleber Franzotti das Neves | Testes sobre o site construído, CT17 a CT23 (28 testes) e testes no navegador CN01 a CN09; CF08, CS03 e CS06 atualizados (Revisão 22) |
| 1.12 | 28/12/2026 | Kleber Franzotti das Neves | CT28 (arquivo de ícones e cache) e CT29 (rodapé), Revisão 29; total de 39 testes de unidade |
| 1.11 | 28/12/2026 | Kleber Franzotti das Neves | CT26 e CT27 (Instagram e informações do pedido) e CN01 a CN06 rolando até o fim antes de conferir as fotos (Revisão 27); total de 37 testes de unidade e 12 no navegador |
| 1.10 | 28/12/2026 | Kleber Franzotti das Neves | Contador e aviso de privacidade: CT04 e CT11 mudados, CT24 e CT25, CN10 a CN12; total de 35 testes de unidade e 12 no navegador (Revisão 24) |
