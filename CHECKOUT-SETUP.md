# Checkout PIX (Mercado Pago) — Como publicar no Hostinger

O site é estático (React) + um mini-backend em **PHP** que gera o PIX.
O segredo (Access Token) fica **só no servidor**, nunca no código do site.

## 1. Build do site

```
npm run build
```

Isso gera a pasta `dist/`. Tudo que está dentro dela vai pro servidor.

## 2. Subir para o Hostinger

Envie o **conteúdo de `dist/`** para a pasta `public_html` (via Gerenciador
de Arquivos ou FTP). Dentro já vão:

- `index.html`, `assets/...` → o site
- `.htaccess` → faz as rotas (`/checkout`, `/obrigado`) e a API funcionarem
- `api/` → o backend PHP:
  - `criar-pix.php` → gera o QR Code PIX
  - `criar-cartao.php` → cobra no cartão de crédito
  - `status.php` → consulta se o pagamento foi aprovado (polling do PIX)

## 3. Configurar o segredo do Mercado Pago (passo CRÍTICO)

No servidor, dentro de `public_html/api/`:

1. Copie `config.example.php` para **`config.php`**.
2. Edite `config.php` e preencha:
   - `MP_ACCESS_TOKEN` → seu **Access Token** do Mercado Pago
   - `SITE_URL` → o endereço do site (ex: `https://seudominio.com`)

> ⚠️ O `config.php` **não** existe no repositório de propósito. Ele só vive no
> servidor. O `.htaccess` bloqueia acesso direto a ele.

## 4. Testar

- Abra o site → clique em **comprar** → cai em `/checkout`.
- Preencha **nome, e-mail e telefone**.
- **PIX:** clique em *Gerar Pix*, escaneie/copie o código e pague.
- **Cartão:** escolha *Cartão de Crédito* → o formulário seguro do Mercado
  Pago aparece (número, validade, CVV, CPF e parcelas) → finalize.
- Quando o pagamento é aprovado, a página vai sozinha para `/obrigado`.

### Importante sobre teste
- PIX e cartão **não funcionam** no `npm run dev` (não tem PHP, e o cartão
  precisa carregar do navegador num domínio real). Teste no Hostinger, ou rode
  um servidor PHP local apontando para a pasta `dist`.
- Para testar sem cobrar de verdade, use as **credenciais de TESTE** do Mercado
  Pago (a Public Key em `src/config.js` e o Access Token em `config.php` ambos
  começam com `TEST-`) + os **cartões de teste** do painel do Mercado Pago.
- O cartão usa a **Public Key** (frontend, em `src/config.js`) para gerar o
  token, e o **Access Token** (servidor, em `config.php`) para cobrar. As duas
  precisam ser do **mesmo ambiente** (as duas de teste, ou as duas de produção).

## 5. Painel administrativo ( /admin )

O site tem um painel próprio de métricas em `seudominio.com/admin`.

1. No `config.php` (servidor), além do Access Token, preencha:
   - `ADMIN_USER` → `mateus`
   - `ADMIN_PASS` → `Mateus.anjos3011` (ou a senha que preferir)
2. Acesse `seudominio.com/admin` e faça login.

O que o painel mostra (atualiza sozinho a cada 5s):
- **Online agora** (quem está no site ao vivo, em qual página, device e IP);
- **Visitantes / Leads / Compras** (hoje e total);
- **Funil** (visitou → checkout → PIX/cartão → comprou);
- **Leads cadastrados** com nome, e-mail e **telefone capturado automaticamente**
  enquanto a pessoa digita (clique no telefone abre o WhatsApp);
- **Atividade recente**.

**Sobre o banco de dados:** os dados ficam num arquivo SQLite
(`api/dados.sqlite`), criado sozinho no primeiro acesso. O `.htaccess` bloqueia
o download dele. É preciso que o PHP tenha a extensão **pdo_sqlite** ativa (vem
ligada por padrão na Hostinger). Para não pesar no servidor, os "pings" de
presença **não** geram log — só atualizam quem está online.

> Para zerar as estatísticas, basta apagar o arquivo `api/dados.sqlite`.

## 6. (Recomendado) Webhook de confirmação

Hoje a confirmação é por _polling_ (a página pergunta o status a cada 4s).
Funciona, mas o ideal depois é cadastrar um **webhook** no Mercado Pago
apontando para um `api/webhook.php` e disparar o e-mail com o PDF a partir
dele. Posso montar isso quando você quiser.

## Segurança — lembrete
- **Access Token** e **Client Secret** são segredos → só no servidor.
- Como eles foram compartilhados em conversa, **regenere-os** no painel do
  Mercado Pago antes de ir pra produção.
- No frontend só fica a **Public Key** (em `src/config.js`), que é pública.
