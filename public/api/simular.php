<?php
// ============================================================
//  SIMULAR PAGAMENTO (somente em modo teste).
//  Dispara o e-mail de entrega como se a compra tivesse sido
//  aprovada — para validar o pós-compra sem pagar de verdade.
//  Protegido: só responde se MODO_TESTE estiver true no config.php.
// ============================================================
require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/entrega.php';

if (!defined('MODO_TESTE') || !MODO_TESTE) {
  responder(403, ['erro' => 'Disponível apenas em modo de teste.']);
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  responder(405, ['erro' => 'POST']);
}

$in    = corpo_json();
$nome  = trim($in['nome'] ?? '');
$email = trim($in['email'] ?? '');
$plano = preg_replace('/[^a-z]/', '', strtolower($in['plano'] ?? 'vip'));
$bumps = array_values(array_filter(explode(',', preg_replace('/[^a-z,\-]/', '', strtolower($in['bumps'] ?? '')))));

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
  responder(422, ['erro' => 'E-mail inválido.']);
}

$erro = null;
$ok = enviar_email_entrega($email, $nome ?: 'mamãe', $plano, $bumps, $erro);

responder(200, [
  'ok'         => $ok,
  'email_erro' => $erro,   // se o e-mail falhar, mostra o motivo (útil pra depurar SMTP)
]);
