# Segurança do site

## Por que o risco é baixo

O site é **estático**: só arquivos HTML, CSS, fontes e imagens. Não tem:
- código rodando no servidor (nada para invadir ou derrubar por erro de programação);
- banco de dados (nenhum dado para vazar);
- formulário, cadastro, login ou pagamento (o site não recebe dados de ninguém);
- JavaScript (nenhum script para ser sequestrado);
- cookies ou rastreadores (nada a declarar sobre cookies na LGPD).

Os pedidos acontecem no WhatsApp, fora do site.

## O que foi feito

### 1. HTTPS
O Render serve o site só por HTTPS, com certificado automático, e redireciona HTTP para HTTPS.
O cabeçalho **HSTS** (`Strict-Transport-Security: max-age=31536000`) faz o navegador usar sempre HTTPS por 1 ano depois da primeira visita.
Não usamos `includeSubDomains` para não afetar outros subdomínios que possam ser criados no domínio.

### 2. Política de segurança de conteúdo (CSP)
Diz ao navegador de onde a página pode carregar coisas. Valor atual (no `render.yaml`):

| Diretiva | Valor | Efeito |
|---|---|---|
| `default-src` | `'self'` | Por padrão, só arquivos do próprio site |
| `script-src` | `'none'` | Nenhum JavaScript roda (o site não usa) |
| `style-src` | `'self'` | Só o CSS dos arquivos `css/` (nada de `<style>` no HTML) |
| `img-src` | `'self' data:` | Só imagens do próprio site |
| `font-src` | `'self'` | Só as fontes da pasta `fontes/` |
| `connect-src` | `'none'` | A página não se conecta a nenhum serviço |
| `object-src` | `'none'` | Sem plugins antigos (Flash etc.) |
| `base-uri` | `'self'` | Impede trocar o endereço base dos links |
| `form-action` | `'none'` | Não há formulários |
| `frame-ancestors` | `'none'` | Ninguém pode colocar o site dentro de outro (clickjacking) |
| `upgrade-insecure-requests` | | Qualquer pedido em HTTP vira HTTPS |

O bloco de dados para o Google (`<script type="application/ld+json">`) não é código executável e não é afetado pela CSP.

**Se um dia incluir um serviço externo** (ex.: Google Analytics, Instagram embutido, mapa), a CSP vai bloquear até que o endereço do serviço seja acrescentado no `render.yaml`. Os testes também vão reclamar de "recurso externo" e de "JavaScript": ajuste-os junto, de propósito.

### 3. Outros cabeçalhos

| Cabeçalho | Valor | Para quê |
|---|---|---|
| `X-Content-Type-Options` | `nosniff` | O navegador não "adivinha" o tipo do arquivo |
| `X-Frame-Options` | `DENY` | Proteção contra clickjacking em navegadores antigos |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Ao clicar no WhatsApp, só o domínio é informado, não o endereço completo |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=(), usb=()` | Desliga recursos do aparelho que o site não usa |
| `Cross-Origin-Opener-Policy` | `same-origin` | Isola a aba do site de janelas abertas por outros sites |

### 4. Fontes locais
As fontes Lobster e Lora estão na pasta `public/fontes/` (licença SIL Open Font License 1.1, que permite isso). Assim, o endereço IP dos visitantes **não** é enviado ao Google Fonts.

### 5. Links do WhatsApp
Todos os botões vão para `https://wa.me/5519999457219`. Os testes conferem o número em cada link, para um erro de digitação não mandar clientes para outra pessoa.

### 6. Repositório
- `.gitignore` impede subir `.env`, zips e arquivos do sistema.
- Não existe nenhum segredo neste projeto (nenhuma chave, token ou senha). Se algum dia existir, ele fica **só** no painel do Render, nunca no repositório.

## Onde ficam os cabeçalhos

**Fonte única: `render.yaml`**, seção `headers`.
- O Render aplica esses cabeçalhos no site publicado.
- `scripts/servidor.js` (o `npm start`) lê o mesmo arquivo e aplica os mesmos cabeçalhos no computador (sem `upgrade-insecure-requests`, que quebraria o `http://localhost`).
- `tests/site.test.js` reprova se algum cabeçalho importante sumir.

## Como conferir depois de publicar

1. Abra o site, aperte F12 → aba *Rede (Network)* → recarregue → clique no primeiro item → *Cabeçalhos de resposta*. Os cabeçalhos acima devem aparecer.
2. Aba *Console*: não pode haver mensagens de "Content Security Policy" bloqueando algo.
3. Opcional: https://securityheaders.com e https://observatory.mozilla.org dão uma nota para os cabeçalhos.

## Verificado e não verificado (06/12/2026)

- **Verificado** no servidor local: cabeçalhos presentes na resposta; página carregada em Chromium sem nenhum bloqueio da CSP e sem arquivo faltando; 20 testes passando.
- **Não verificado** (site ainda não publicado): os cabeçalhos no Render de verdade, o redirecionamento HTTP → HTTPS e o certificado do domínio. Conferir no primeiro deploy (README, seção 4).
