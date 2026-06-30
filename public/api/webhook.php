<?php
// ============================================================
//  Webhook do Mercado Pago.
//  O MP avisa aqui quando um pagamento muda de status.
//  Nós re-consultamos o pagamento direto no MP (fonte da verdade)
//  e, se estiver "approved", enviamos o e-mail de entrega — só 1x.
// ============================================================
require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/entrega.php';

// MP pode mandar o id de várias formas (querystring ou JSON no corpo)
$in = corpo_json();
$id = '';
if (!empty($in['data']['id']))      $id = $in['data']['id'];
elseif (!empty($_GET['data_id']))   $id = $_GET['data_id'];
elseif (!empty($_GET['id']))        $id = $_GET['id'];
$id = preg_replace('/\D/', '', (string) $id);

// Sempre responde 200 rápido pro MP não ficar reenviando
if ($id === '') { http_response_code(200); echo 'ok'; exit; }

// Re-consulta o pagamento real no Mercado Pago
$r = mp_request('GET', '/v1/payments/' . $id);
if ($r['http'] < 200 || $r['http'] >= 300 || empty($r['body'])) {
  http_response_code(200); echo 'ok'; exit;
}

$p      = $r['body'];
$status = $p['status'] ?? '';
$email  = trim($p['payer']['email'] ?? '');
$nome   = trim(($p['payer']['first_name'] ?? '') . ' ' . ($p['payer']['last_name'] ?? ''));
$ref    = explode('|', strtolower($p['external_reference'] ?? 'vip|'));
$plano  = preg_replace('/[^a-z]/', '', $ref[0] ?? 'vip');
$bumps  = array_values(array_filter(explode(',', $ref[1] ?? '')));

if ($status === 'approved' && $email !== '') {
  $pdo = db();
  // idempotência: só envia se ainda não enviamos para este pagamento
  $st = $pdo->prepare("SELECT 1 FROM entregas WHERE payment_id = ?");
  $st->execute([$id]);
  if (!$st->fetchColumn()) {
    $pdo->prepare("INSERT OR IGNORE INTO entregas (payment_id, email, sent_at) VALUES (?,?,?)")
        ->execute([$id, $email, time()]);
    $erro = null;
    enviar_email_entrega($email, $nome, $plano, $bumps, $erro); // falha de e-mail não trava o webhook
  }
}

http_response_code(200);
echo 'ok';
