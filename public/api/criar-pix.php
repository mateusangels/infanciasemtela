<?php
// ============================================================
//  Gera uma cobrança PIX no Mercado Pago e devolve o QR Code.
//  POST JSON: { nome, email, cpf, descricao, valor }
//  Resposta:  { id, status, qr_code, qr_code_base64, ticket_url }
// ============================================================
require_once __DIR__ . '/_bootstrap.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  responder(405, ['erro' => 'Método não permitido']);
}

$in = corpo_json();

$nome  = trim($in['nome'] ?? '');
$email = trim($in['email'] ?? '');
$cpf   = preg_replace('/\D/', '', $in['cpf'] ?? '');     // opcional
$tel   = preg_replace('/\D/', '', $in['telefone'] ?? ''); // opcional
$desc  = trim($in['descricao'] ?? 'Kit Casinhas de Papel');
$valor = round((float) ($in['valor'] ?? 0), 2);
$plano = preg_replace('/[^a-z]/', '', strtolower($in['plano'] ?? 'vip'));     // basico | vip
$bumps = preg_replace('/[^a-z,\-]/', '', strtolower($in['bumps'] ?? ''));      // ex: album-copa,experimentos

// ---- Validação no servidor (não confie no front) ----
if ($nome === '' || mb_strlen($nome) < 3) {
  responder(422, ['erro' => 'Informe o nome completo.']);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
  responder(422, ['erro' => 'E-mail inválido.']);
}
if ($valor <= 0) {
  responder(422, ['erro' => 'Valor inválido.']);
}

// separa primeiro/último nome
$partes = preg_split('/\s+/', $nome);
$first  = $partes[0];
$last   = count($partes) > 1 ? end($partes) : $partes[0];

$payer = [
  'email'      => $email,
  'first_name' => $first,
  'last_name'  => $last,
];
// CPF é opcional (só envia se vier com 11 dígitos)
if (strlen($cpf) === 11) {
  $payer['identification'] = ['type' => 'CPF', 'number' => $cpf];
}
// Telefone é opcional
if (strlen($tel) >= 10) {
  $payer['phone'] = [
    'area_code' => substr($tel, 0, 2),
    'number'    => substr($tel, 2),
  ];
}

$payload = [
  'transaction_amount' => $valor,
  'description'        => $desc,
  'payment_method_id'  => 'pix',
  'payer'              => $payer,
  'external_reference' => $plano . '|' . $bumps,   // plano|bumps (usado na entrega)
];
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
  $msg = $r['body']['message'] ?? 'Erro ao criar o pagamento.';
  responder($r['http'] ?: 502, ['erro' => $msg, 'mp' => $r['body']]);
}

$b   = $r['body'];
$txd = $b['point_of_interaction']['transaction_data'] ?? [];

responder(200, [
  'id'             => $b['id'] ?? null,
  'status'         => $b['status'] ?? 'pending',
  'qr_code'        => $txd['qr_code'] ?? null,          // copia e cola
  'qr_code_base64' => $txd['qr_code_base64'] ?? null,   // imagem PNG (base64)
  'ticket_url'     => $txd['ticket_url'] ?? null,
]);
