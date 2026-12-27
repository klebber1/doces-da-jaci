---
rotulo: DOC-57
---
# Plano de Testes

<p class="subtitulo">Como eu provo que o site funciona e está seguro</p>

| Campo | Valor |
|---|---|
| Projeto | Site da Doces da Jaci (docesdajaci.com.br) |
| Documento | DOC-57 – Plano de Testes |
| Versão / Situação | 1.8 / Em vigor (aprovado por Kleber Franzotti das Neves em 27/12/2026) |
| Data de elaboração | 07/12/2026 |
| Proprietária | Doces da Jaci – Jaciane (a empresa ainda não tem CNPJ) |
| Elaboração | Kleber Franzotti das Neves |
| Classificação | Interno |

> **Como ler.** Eu marquei como **Situação atual** o que já existe e já rodei, e como **Proposta** o que eu planejei e ainda vou pôr em prática. **[A DEFINIR]** depende de decisão minha ou da confeitaria. O modelo do Spin não tem um plano de testes numerado, por isso eu usei o número 57, o seguinte ao último documento do modelo (DOC-56).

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
| Componente | Cada arquivo conferido isoladamente: HTML, CSS, `render.yaml`, `robots.txt`, `sitemap.xml` | `node --test` (21 testes) | Situação atual |
| Sistema | O site inteiro aberto num navegador, com os mesmos cabeçalhos do Render | Chromium pelo Playwright, com `npm start` | Situação atual (manual, com roteiro) |
| Integração de sistemas | O link abre o WhatsApp; a prévia do link aparece; o domínio aponta para o Render | Aparelho de verdade e ferramentas externas | Situação atual (manual) |
| Aceitação | A confeitaria confere textos, preços e fotos num celular | Roteiro da seção 8 | Proposta |

**Regressão:** os 21 testes rodam sozinhos a cada push, no build do Render. Se um falhar, o Render não publica e o site antigo continua no ar (RNF005).
**Confirmação:** depois de cada correção, eu rodo de novo o teste que tinha falhado e confiro no navegador o ponto corrigido.

## 5. Testes automáticos (componente e regressão)

| ID | Teste (nome no arquivo de testes) | Requisitos |
|---|---|---|
| CT01 | arquivos obrigatórios existem | RF001, RF004 |
| CT02 | todo arquivo citado existe (index e 404) | RF001, RF004 |
| CT03 | sem `<style>` nem `style="..."` (index e 404) | RNF002 |
| CT04 | sem JavaScript (index e 404) | RNF002 |
| CT05 | toda imagem tem alt, largura e altura (index e 404) | RNF008, RNF004 |
| CT06 | nada carregado de outro site (index e 404) | RNF003, RNF009 |
| CT07 | idioma, título, descrição, canonical e Open Graph | RF005 |
| CT08 | dados estruturados (JSON-LD) são JSON válido | RF005 |
| CT09 | todos os links de WhatsApp vão para o número certo | RF002, RF003, RN02 |
| CT10 | cada produto tem foto, nome, preço em reais (nas travessas, "a partir de R$ 00,00") e botão de pedido; são 8 produtos | RF001, RN01 |
| CT11 | cabeçalhos de segurança presentes, com `default-src 'none'`, `script-src 'none'` e `frame-ancestors 'none'` | RNF001, RNF002, RNF011 |
| CT12 | fontes locais e sem endereços externos | RNF003 |
| CT13 | `robots.txt` e `sitemap.xml` apontam para o domínio | RF005 |
| CT14 | nenhum segredo nem `.env` no projeto publicado | RNF009 |
| CT15 | imagens mantêm a proporção (`height: auto`) | RNF007 |
| CT16 | tema claro: `color-scheme: only light` nas duas páginas e no `:root` do CSS | RNF007 |

Os testes de CT02 a CT06 rodam uma vez para cada página, por isso o total é 21.

## 6. Testes de segurança

| ID | O que eu verifico | Como | Referência | Situação |
|---|---|---|---|---|
| CS01 | Cabeçalhos no site publicado (CSP, HSTS, nosniff, X-Frame-Options, Referrer-Policy, COOP), cookies e redirecionamento para HTTPS | MDN HTTP Observatory em docesdajaci.com.br | WSTG 4.2.7, 4.2.12, 4.2.14 | Situação atual |
| CS02 | Certificado válido, versões de TLS e cifras | Qualys SSL Labs em docesdajaci.com.br | WSTG 4.9; Top 10 A04 | Proposta |
| CS03 | Nenhum arquivo esquecido em `public/` (`.zip`, `.bak`, `.md`, `.yaml`, `.env`) | Hoje, o CT14 cobre `.env`. Proponho ampliar para os outros tipos | WSTG 4.2.4 | Proposta |
| CS04 | Nenhum registro DNS antigo apontando para serviço desativado | Leitura da zona DNS na Hostinger | WSTG 4.2.10 | Proposta |
| CS05 | O servidor só responde a GET e HEAD | `curl -X OPTIONS` e `curl -X POST` no endereço do site | WSTG 4.2.6 | Proposta |
| CS06 | Dependências das ferramentas de documentação sem vulnerabilidade conhecida | `npm audit` em `ferramentas/documentacao` (o site em si não tem dependências) | Top 10 A03 | Proposta |
| CS07 | Verificação em duas etapas nas contas | Painel de cada serviço (GitHub, Render, Hostinger) | DOC-49 | Situação atual (confirmado em 06/12/2026) |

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
| CF08 | Automatizar CF01 a CF05 com o Playwright | Os mesmos resultados, sem depender de conferência manual | Proposta [A DEFINIR] |
| CF09 | Abrir o site com o modo escuro automático do navegador ligado | O fundo continua creme e os textos continuam marrons | Situação atual (Chromium com escurecimento forçado, 15/12/2026). Samsung Internet: pode ignorar a declaração |

## 8. Roteiro de aceitação (para a confeitaria)

A cada versão nova, a Jaciane ou eu conferimos num celular de verdade:

1. O site abre por docesdajaci.com.br, com o cadeado.
2. Os nomes, as descrições, as porções e os preços estão certos (RN01).
3. As fotos são dos doces certos.
4. Cada botão "Pedir pelo WhatsApp" abre a conversa com o nome do doce certo.
5. Os avisos de prazo estão em dia (RN03). Desde 22/12/2026 não há produto com prazo no site.

## 9. Critérios de entrada e de saída

- **Entrada:** a mudança está comentada em primeira pessoa (DOC-55) e o histórico do `README.md` está atualizado.
- **Saída, antes do commit:** 21 de 21 testes automáticos aprovados e CF01 a CF05 conferidos no servidor local.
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
