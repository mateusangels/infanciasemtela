<?php
// ============================================================
//  Entrega automática: monta e envia o e-mail com os links do
//  material assim que o pagamento é aprovado.
//  Usa SMTP (Hostinger) direto, sem bibliotecas externas.
// ============================================================

// Pastas oficiais no Google Drive (espelho do src/config.js -> entrega).
// Devolve as pastas que o cliente tem direito (plano + order bumps marcados).
function entrega_pastas($plano = 'vip', $bumps = []) {
  $cat = [
    'principais'   => ['nome' => 'Casinhas Principais',           'url' => 'https://drive.google.com/drive/folders/1iXuOgselrJu_BFxa6z7tdcett_INv89y?usp=sharing'],
    'bonus'        => ['nome' => 'Casinhas Bônus',                'url' => 'https://drive.google.com/drive/folders/1O7AQowdHYvaDNSlICj35_Vq5PQfupvDM?usp=sharing'],
    'copa'         => ['nome' => 'Álbum Copa do Mundo Kids',      'url' => 'https://drive.google.com/drive/folders/1iIi_a2xzmieZ7ne26vQHOL3yE3P8Lsaa?usp=sharing'],
    'biblicos'     => ['nome' => 'Mini Livros Bíblicos',          'url' => 'https://drive.google.com/drive/folders/1Pszm08fhOKzzW9FUJYepSPh33mrKUOm0?usp=sharing'],
    'experimentos' => ['nome' => '150 Experimentos Científicos',  'url' => 'https://drive.google.com/drive/folders/1gH5sZk59c-l6Q4r4kL1SkVCSFPyTQs73?usp=sharing'],
    'tudo'         => ['nome' => 'Pacote Completo — Tudo Junto',  'url' => 'https://drive.google.com/drive/folders/1LMhLKXAxufg9bxYFna3V7e84lr1jutXc?usp=sharing'],
  ];
  $planoMap = [
    'basico' => ['principais'],
    'vip'    => ['principais', 'bonus', 'copa', 'biblicos'],
  ];
  $bumpMap = [
    'album-copa'      => 'copa',
    'livros-biblicos' => 'biblicos',
    'experimentos'    => 'experimentos',
  ];

  $bumps = is_array($bumps) ? $bumps : [];
  $temTodos = in_array('album-copa', $bumps) && in_array('livros-biblicos', $bumps) && in_array('experimentos', $bumps);

  // levou tudo (VIP + os 3 bumps) → manda só o pacotão que junta tudo
  if ($plano === 'vip' && $temTodos) {
    return [$cat['tudo']];
  }

  $ids = $planoMap[$plano] ?? $planoMap['vip']; // plano desconhecido → entrega o completo
  foreach ($bumps as $b) {
    if (isset($bumpMap[$b])) $ids[] = $bumpMap[$b];
  }
  $ids = array_values(array_unique($ids));

  $out = [];
  foreach ($ids as $id) {
    if (isset($cat[$id])) $out[] = $cat[$id];
  }
  return $out;
}

function email_html_entrega($nome, $plano = 'vip', $bumps = []) {
  $nome = htmlspecialchars($nome ?: 'mamãe', ENT_QUOTES, 'UTF-8');
  $whats = 'https://wa.me/5561998221210';

  $botoes = '';
  foreach (entrega_pastas($plano, $bumps) as $p) {
    $url  = htmlspecialchars($p['url'], ENT_QUOTES, 'UTF-8');
    $nm   = htmlspecialchars($p['nome'], ENT_QUOTES, 'UTF-8');
    $botoes .= '
      <tr><td style="padding:6px 0;">
        <a href="' . $url . '" style="display:block;background:#FF1A6C;color:#ffffff;text-decoration:none;
           font-weight:bold;text-align:center;padding:14px 18px;border-radius:999px;font-size:15px;">
          📂 Abrir &ldquo;' . $nm . '&rdquo; no Drive
        </a>
      </td></tr>';
  }

  return '<!doctype html><html><body style="margin:0;background:#FFFBEC;font-family:Arial,Helvetica,sans-serif;color:#3a2f33;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFFBEC;padding:24px 12px;">
      <tr><td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:18px;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,.08);">
          <tr><td style="background:linear-gradient(135deg,#FF4D8D,#FF1A6C);padding:28px 24px;text-align:center;color:#fff;">
            <div style="font-size:40px;line-height:1;">🎉</div>
            <h1 style="margin:8px 0 0;font-size:22px;">Compra aprovada!</h1>
            <p style="margin:6px 0 0;opacity:.9;font-size:14px;">Seu Super Kit Casinhas de Papel está liberado</p>
          </td></tr>
          <tr><td style="padding:24px;">
            <p style="font-size:16px;margin:0 0 14px;">Parabéns, ' . $nome . '! 💛</p>
            <p style="font-size:14px;line-height:1.6;margin:0 0 18px;color:#6b5b61;">
              Todo o material já está pronto pra imprimir. É só tocar em cada pasta abaixo para acessar os arquivos no Google Drive:
            </p>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">' . $botoes . '</table>
            <p style="font-size:13px;line-height:1.6;margin:20px 0 0;color:#6b5b61;">
              Prefere receber pelo WhatsApp ou ficou com alguma dúvida? Fale com a gente:
            </p>
            <p style="margin:10px 0 0;">
              <a href="' . $whats . '" style="display:inline-block;background:#25D366;color:#fff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:999px;font-size:14px;">
                💬 Falar no WhatsApp
              </a>
            </p>
          </td></tr>
          <tr><td style="padding:16px 24px;background:#FFF0F5;text-align:center;font-size:12px;color:#9b8a90;">
            Guarde este e-mail. Boa diversão! 💛<br>Kit Casinhas de Papel — Infância Sem Tela
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body></html>';
}

// ---- Cliente SMTP mínimo (porta 465 = SSL; 587 = STARTTLS) ----
function smtp_send($para, $assunto, $html, &$erro = null) {
  $host = defined('MAIL_HOST') ? MAIL_HOST : 'smtp.hostinger.com';
  $port = defined('MAIL_PORT') ? (int) MAIL_PORT : 465;
  $user = defined('MAIL_USER') ? MAIL_USER : '';
  $pass = defined('MAIL_PASS') ? MAIL_PASS : '';
  $from = defined('MAIL_FROM') ? MAIL_FROM : $user;
  $fromName = defined('MAIL_FROM_NAME') ? MAIL_FROM_NAME : 'Kit Casinhas de Papel';

  if ($user === '' || $pass === '') { $erro = 'SMTP não configurado (MAIL_USER/MAIL_PASS).'; return false; }

  $transport = ($port === 465 ? 'ssl://' : '') . $host . ':' . $port;
  $fp = @stream_socket_client($transport, $errno, $errstr, 20);
  if (!$fp) { $erro = "Conexão SMTP: $errstr ($errno)"; return false; }
  stream_set_timeout($fp, 20);

  $ler = function () use ($fp) {
    $data = '';
    while (($linha = fgets($fp, 600)) !== false) {
      $data .= $linha;
      if (isset($linha[3]) && $linha[3] === ' ') break;
    }
    return $data;
  };
  $cmd = function ($c) use ($fp, $ler) { fwrite($fp, $c . "\r\n"); return $ler(); };

  $host_ehlo = parse_url(defined('SITE_URL') ? SITE_URL : '', PHP_URL_HOST) ?: 'localhost';
  $ler();                 // banner 220
  $cmd('EHLO ' . $host_ehlo);

  if ($port === 587) {    // upgrade TLS quando não é SSL implícito
    $cmd('STARTTLS');
    stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT);
    $cmd('EHLO ' . $host_ehlo);
  }

  $cmd('AUTH LOGIN');
  $cmd(base64_encode($user));
  $respAuth = $cmd(base64_encode($pass));
  if (strpos($respAuth, '235') === false) { $erro = 'Login SMTP falhou: ' . trim($respAuth); fclose($fp); return false; }

  $cmd('MAIL FROM:<' . $from . '>');
  $cmd('RCPT TO:<' . $para . '>');
  $cmd('DATA');

  $cab  = 'From: =?UTF-8?B?' . base64_encode($fromName) . "?= <{$from}>\r\n";
  $cab .= "To: <{$para}>\r\n";
  $cab .= 'Subject: =?UTF-8?B?' . base64_encode($assunto) . "?=\r\n";
  $cab .= "MIME-Version: 1.0\r\n";
  $cab .= "Content-Type: text/html; charset=UTF-8\r\n";
  $cab .= 'Date: ' . date('r') . "\r\n";

  $corpo = preg_replace('/^\./m', '..', $html); // dot-stuffing
  $respMsg = $cmd($cab . "\r\n" . $corpo . "\r\n.");
  $cmd('QUIT');
  fclose($fp);

  if (strpos($respMsg, '250') === false) { $erro = 'Servidor recusou o envio: ' . trim($respMsg); return false; }
  return true;
}

function enviar_email_entrega($para, $nome, $plano = 'vip', $bumps = [], &$erro = null) {
  return smtp_send($para, 'Seu Kit Casinhas de Papel chegou! 🎉', email_html_entrega($nome, $plano, $bumps), $erro);
}
