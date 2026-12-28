# Segurança do site

## Por que o risco é baixo

Eu fiz o site **estático**: só arquivos HTML, CSS, fontes e imagens. Ele não tem:
- código rodando no servidor (nada para invadir ou derrubar por erro de programação);
- banco de dados (nenhum dado para vazar);
- formulário, cadastro, login ou pagamento (o site não recebe dados de ninguém);
- JavaScript próprio: o único script, desde a versão 1.4.0, é o contador de visitas GoatCounter, copiado sem alteração e guardado no próprio site (o teste confere o SHA-384 do original);
- cookies (o contador não usa cookies nem guarda nada no navegador, por isso não há aviso de cookies a exibir).

Os pedidos acontecem no WhatsApp, fora do site.

## O que eu fiz

### 1. HTTPS
O Render serve o site só por HTTPS, com certificado automático, e redireciona HTTP para HTTPS.
O cabeçalho **HSTS** (`Strict-Transport-Security: max-age=31536000`) faz o navegador usar sempre HTTPS por 1 ano depois da primeira visita.
Eu não usei `includeSubDomains` para não afetar subdomínios que eu possa criar no futuro.

### 2. Política de segurança de conteúdo (CSP)
A CSP diz ao navegador de onde a página pode carregar coisas. O valor atual (no `render.yaml`) é:

| Diretiva | Valor | Efeito |
|---|---|---|
| `default-src` | `'none'` | Por padrão, tudo é bloqueado; só carrega o que eu liberei nas linhas abaixo (Revisão 06) |
| `script-src` | `'self'` | Só scripts do próprio site, e nunca código escrito dentro da página; hoje é só o contador `js/goatcounter-v5.js` (versão 1.4.0) |
| `style-src` | `'self'` | Só o CSS da pasta `css/` (nada de estilo dentro do HTML) |
| `img-src` | `'self'` | Só imagens do próprio site (imagens `data:` deixaram de ser liberadas na versão 1.3.0, porque o site não usa) |
| `font-src` | `'self'` | Só as fontes da pasta `fontes/` |
| `connect-src` | `https://docesdajaci.goatcounter.com` | A página só pode enviar dados para a minha conta do contador (versão 1.4.0) |
| `object-src` | `'none'` | Sem plugins antigos (Flash e parecidos) |
| `base-uri` | `'self'` | Impede trocar o endereço base dos links |
| `form-action` | `'none'` | Não há formulários |
| `frame-ancestors` | `'none'` | Ninguém pode colocar o site dentro de outro (clickjacking) |
| `upgrade-insecure-requests` | | Qualquer pedido em HTTP vira HTTPS |

Em 07/12/2026 eu rodei o **MDN HTTP Observatory** em docesdajaci.com.br: todos os itens passaram, sem nenhum desconto. A única recomendação era trocar `default-src 'self'` por `default-src 'none'`, o que eu fiz na Revisão 06. Não ativei o HSTS *preload*, porque ele vale para todos os subdomínios e leva meses para ser desfeito.

O bloco de dados para o Google (`<script type="application/ld+json">`) não é código executável e não é afetado pela CSP.

**Contador de visitas (versão 1.4.0).** Escolhi o GoatCounter porque ele não usa cookies e guarda só números agregados. O endereço IP e o navegador ficam só na memória dele por até 8 horas, para não contar a mesma visita duas vezes, e nunca vão para o disco (política de privacidade do GoatCounter, versão de 8/6/2025). Os servidores ficam na Finlândia e na Alemanha. Se o arquivo do contador for bloqueado, os botões do WhatsApp funcionam igual (teste CN12). O aviso de privacidade (`privacidade.html`) informa a responsável, o contato e o prazo de guarda dos dados dos pedidos (12 meses).

**Se um dia eu incluir um serviço externo** (Google Analytics, Instagram embutido, mapa), a CSP vai bloquear até eu acrescentar o endereço do serviço no `render.yaml`. Os testes também vão reclamar de "recurso externo" e de "JavaScript", e eu ajusto os dois juntos, de propósito.

### 3. Outros cabeçalhos

| Cabeçalho | Valor | Para quê |
|---|---|---|
| `X-Content-Type-Options` | `nosniff` | O navegador não "adivinha" o tipo do arquivo |
| `X-Frame-Options` | `DENY` | Proteção contra clickjacking em navegadores antigos |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Ao clicar no WhatsApp, só o domínio é informado, não o endereço completo |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=(), usb=()` | Desliga recursos do aparelho que o site não usa |
| `Cross-Origin-Opener-Policy` | `same-origin` | Isola a aba do site de janelas abertas por outros sites |

### 4. Fontes locais
As fontes Lobster e Lora ficam na pasta `src/fontes/` (publicada em `dist/fontes/`) (a licença SIL Open Font License 1.1 permite isso). Assim, o endereço IP dos visitantes **não** é enviado ao Google Fonts.

### 5. Links do WhatsApp
Todos os botões vão para `https://wa.me/5519999457219` e abrem em nova aba com `rel="noopener noreferrer"`. Os testes conferem o número e esses atributos em cada link, para que um erro de digitação não mande clientes para outra pessoa.

### 6. Repositório
- O `.gitignore` impede subir `.env`, zips e arquivos do sistema.
- Não existe nenhum segredo neste projeto (nenhuma chave, token ou senha). Se algum dia existir, ele fica **só** no painel do Render, nunca no repositório.

## Onde ficam os cabeçalhos

**Fonte única: `render.yaml`**, na seção `headers`.
- O Render aplica esses cabeçalhos no site publicado.
- O `scripts/servidor.js` (o `npm start`) lê o mesmo arquivo e aplica os mesmos cabeçalhos no meu computador, sem o `upgrade-insecure-requests`, que quebraria o `http://localhost`.
- O `tests/unidade/site.test.js` reprova se algum cabeçalho importante sumir.

## Como eu confiro depois de publicar

1. Abro o site, aperto F12, aba *Rede (Network)*, recarrego, clico no primeiro item e vejo *Cabeçalhos de resposta*. Os cabeçalhos acima devem aparecer.
2. Na aba *Console* não pode haver mensagens de "Content Security Policy" bloqueando algo.
3. Opcional: https://securityheaders.com e https://observatory.mozilla.org dão uma nota para os cabeçalhos.

## O que já conferi e o que falta (atualizado em 07/12/2026)

- **Conferido** no servidor local (06/12/2026 e 07/12/2026): cabeçalhos presentes na resposta; página carregada no Chromium sem nenhum bloqueio da CSP e sem arquivo faltando; 20 testes passando.
- **Conferido no site publicado** (07/12/2026, MDN HTTP Observatory, com a Revisão 05 no ar): todos os cabeçalhos, o redirecionamento de HTTP para HTTPS e nenhum cookie. Todos os itens passaram.
- **Falta conferir:** o certificado do domínio (Qualys SSL Labs), o redirecionamento do `www` e o Observatory de novo, depois de publicar a CSP com `default-src 'none'`.
