<?php
// ============================================================
//  Consulta o status de um pagamento (para o front fazer polling).
//  GET ?id=<payment_id>
//  Resposta: { status }  -> "approved" quando o PIX é pago
// ============================================================
require_once __DIR__ . '/_bootstrap.php';

$id = preg_replace('/\D/', '', $_GET['id'] ?? '');
if ($id === '') {
  responder(422, ['erro' => 'id ausente']);
}

$r = mp_request('GET', '/v1/payments/' . $id);

if ($r['http'] < 200 || $r['http'] >= 300 || empty($r['body'])) {
  responder($r['http'] ?: 502, ['erro' => 'Não foi possível consultar o pagamento.']);
}

responder(200, [
  'status'        => $r['body']['status'] ?? 'unknown',
  'status_detail' => $r['body']['status_detail'] ?? null,
]);
