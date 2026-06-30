<?php
// ============================================================
//  MODELO DE CONFIGURAÇÃO DO BACKEND
//
//  COMO USAR no Hostinger:
//   1. Copie este arquivo para "config.php" (na mesma pasta /api).
//   2. Preencha os campos marcados com COLE_AQUI / SUA_SENHA.
//   3. NUNCA suba o config.php para repositório público.
//
//  ⚠️ Access Token, senha do admin e senha do e-mail são SEGREDOS.
//     Ficam só aqui no servidor.
// ============================================================

// ----- Mercado Pago -----
// Access Token (produção começa com APP_USR-...; teste com TEST-...)
define('MP_ACCESS_TOKEN', 'COLE_AQUI_O_SEU_ACCESS_TOKEN');

// Endereço do site (CORS + notification_url do webhook). Com https://
define('SITE_URL', 'https://infanciasemtela.angelsdev.tech');

// Modo teste: libera o botão "simular pagamento". Deixe false em produção real.
define('MODO_TESTE', true);

// ----- PREÇOS (mude aqui SEM precisar subir zip de novo!) -----
define('PRECO_VIP', 27.00);     // pacote completo VIP
define('PRECO_BASICO', 16.90);  // pacote básico
define('PRECO_PROMO', 17.90);   // desconto do pop-up de saída
define('PRECO_BUMPS', [         // ofertas adicionais (order bumps)
  'album-copa'      => 10.00,
  'livros-biblicos' => 4.90,
  'experimentos'    => 10.00,
]);

// ----- Pixel da Meta (Facebook/Instagram) -----
// Cole o ID do Pixel pra ligar o rastreamento (PageView, InitiateCheckout, Purchase).
// Deixe '' (vazio) pra desligar. Não precisa rebuildar pra trocar.
define('FB_PIXEL', '');

// ----- Painel administrativo ( /admin ) -----
define('ADMIN_USER', 'mateus');
define('ADMIN_PASS', 'COLE_AQUI_SUA_SENHA'); // ex: Mateus.anjos3011

// ----- E-mail de entrega (SMTP Hostinger) -----
define('MAIL_HOST', 'smtp.hostinger.com');
define('MAIL_PORT', 465); // 465 = SSL
define('MAIL_USER', 'infanciasemtela@nexor.angelsdev.tech');
define('MAIL_PASS', 'COLE_AQUI_A_SENHA_DO_EMAIL'); // senha do e-mail
define('MAIL_FROM', 'infanciasemtela@nexor.angelsdev.tech');
define('MAIL_FROM_NAME', 'Infância Sem Tela');
