<?php
// ============================================================
//  Cobra um pagamento por CARTÃO DE CRÉDITO no Mercado Pago.
//
//  IMPORTANTE: o número do cartão NUNCA chega aqui. O navegador
//  usa o SDK do Mercado Pago (Card Payment Brick) para "tokenizar"
//  o cartão e nos manda apenas um TOKEN descartável. É esse token
//  que enviamos ao Mercado Pago para criar o pagamento.
//
//  POST JSON: {
//    token, payment_method_id, issuer_id, installments,
//    transaction_amount, descricao, nome,
//    payer: { email, identification: { type, number } }
//  }
//  Resposta: { id, status, status_detail }
// ============================================================
require_once __DIR__ . '/_bootstrap.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  responder(405, ['erro' => 'Método não permitido']);
}

$in = corpo_json();

$token   = trim($in['token'] ?? '');
$pmId    = trim($in['payment_method_id'] ?? '');
$issuer  = $in['issuer_id'] ?? null;
$parcl   = (int) ($in['installments'] ?? 1);
$valor   = round((float) ($in['transaction_amount'] ?? 0), 2);
$desc    = trim($in['descricao'] ?? 'Kit Casinhas de Papel');
$nome    = trim($in['nome'] ?? '');
$plano   = preg_replace('/[^a-z]/', '', strtolower($in['plano'] ?? 'vip'));    // basico | vip
$bumps   = preg_replace('/[^a-z,\-]/', '', strtolower($in['bumps'] ?? ''));     // ex: album-copa,experimentos

$payerIn = is_array($in['payer'] ?? null) ? $in['payer'] : [];
$email   = trim($payerIn['email'] ?? '');
$idIn    = is_array($payerIn['identification'] ?? null) ? $payerIn['identification'] : [];
$docTipo = trim($idIn['type'] ?? 'CPF');
$docNum  = preg_replace('/\D/', '', $idIn['number'] ?? '');

// ---- Validação no servidor (não confie no front) ----
if ($token === '') {
  responder(422, ['erro' => 'Token do cartão ausente.']);
}
if ($pmId === '') {
  responder(422, ['erro' => 'Bandeira do cartão não identificada.']);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
  responder(422, ['erro' => 'E-mail inválido.']);
}
if ($valor <= 0) {
  responder(422, ['erro' => 'Valor inválido.']);
}
if ($parcl < 1) {
  $parcl = 1;
}

$payer = ['email' => $email];
if ($docNum !== '') {
  $payer['identification'] = ['type' => $docTipo ?: 'CPF', 'number' => $docNum];
}
if ($nome !== '') {
  $partes = preg_split('/\s+/', $nome);
  $payer['first_name'] = $partes[0];
  $payer['last_name']  = count($partes) > 1 ? end($partes) : $partes[0];
}

$payload = [
  'transaction_amount' => $valor,
  'token'              => $token,
  'description'        => $desc,
  'installments'       => $parcl,
  'payment_method_id'  => $pmId,
  'payer'              => $payer,
  'external_reference' => $plano . '|' . $bumps,   // plano|bumps (usado na entrega)
];
if ($issuer !== null && $issuer !== '') {
  $payload['issuer_id'] = $issuer;
}
// avisa o webhook quando o pagamento for aprovado (entrega automática por e-mail)
if (defined('SITE_URL') && stripos(SITE_URL, 'https://') === 0) {
  $payload['notification_url'] = rtrim(SITE_URL, '/') . '/api/webhook.php';
}

// chave de idempotência evita cobrança duplicada em recliques
$idem = bin2hex(random_bytes(16));
$r = mp_request('POST', '/v1/payments', $payload, ['X-Idempotency-Key: ' . $idem]);

if ($r['err']) {
  responder(502, ['erro' => 'Falha ao falar com o Mercado Pago.', 'detalhe' => $r['err']]);
}
if ($r['http'] < 200 || $r['http'] >= 300 || empty($r['body'])) {
  $msg = $r['body']['message'] ?? 'Erro ao processar o cartão.';
  responder($r['http'] ?: 502, ['erro' => $msg, 'mp' => $r['body']]);
}

$b = $r['body'];

responder(200, [
  'id'            => $b['id'] ?? null,
  'status'        => $b['status'] ?? 'pending',          // approved | in_process | rejected
  'status_detail' => $b['status_detail'] ?? null,
]);
