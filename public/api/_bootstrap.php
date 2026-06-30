<?php
// ============================================================
//  Bootstrap comum dos endpoints (CORS, config, helpers)
// ============================================================

// Carrega o segredo (config.php). Se não existir, erro claro.
$cfg = __DIR__ . '/config.php';
if (!file_exists($cfg)) {
  http_response_code(500);
  header('Content-Type: application/json; charset=utf-8');
  echo json_encode([
    'erro' => 'Backend não configurado: copie config.example.php para config.php e preencha o Access Token.',
  ]);
  exit;
}
require_once $cfg;

// ---- CORS (mesmo domínio em produção; libera o SITE_URL) ----
$origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';
if ($origin && defined('SITE_URL') && rtrim($origin, '/') === rtrim(SITE_URL, '/')) {
  header('Access-Control-Allow-Origin: ' . $origin);
}
header('Vary: Origin');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

// Responde preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(204);
  exit;
}

// ---- Helpers ----
function responder($code, $data) {
  http_response_code($code);
  echo json_encode($data);
  exit;
}

function corpo_json() {
  $raw = file_get_contents('php://input');
  $d = json_decode($raw, true);
  return is_array($d) ? $d : [];
}

// Chamada à API do Mercado Pago via cURL
function mp_request($method, $path, $payload = null, $headers = []) {
  $ch = curl_init('https://api.mercadopago.com' . $path);
  $base = [
    'Authorization: Bearer ' . MP_ACCESS_TOKEN,
    'Content-Type: application/json',
  ];
  curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CUSTOMREQUEST  => $method,
    CURLOPT_HTTPHEADER     => array_merge($base, $headers),
    CURLOPT_TIMEOUT        => 20,
  ]);
  if ($payload !== null) {
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
  }
  $resp = curl_exec($ch);
  $http = curl_getinfo($ch, CURLINFO_HTTP_CODE);
  $err  = curl_error($ch);
  curl_close($ch);
  return [
    'http' => $http,
    'body' => json_decode($resp, true),
    'err'  => $err,
  ];
}
