<?php
// ============================================================
//  Painel administrativo (/admin).
//   ?action=login  (POST {usuario, senha})  -> { token }
//   ?action=data   (GET, header X-Admin-Token) -> métricas + leads + ao vivo
//
//  Usuário e senha ficam SÓ no servidor (config.php): ADMIN_USER / ADMIN_PASS.
// ============================================================
require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/db.php';

if (!defined('ADMIN_USER') || !defined('ADMIN_PASS') || ADMIN_PASS === '') {
  responder(500, ['erro' => 'Admin não configurado: defina ADMIN_USER e ADMIN_PASS no config.php.']);
}

function admin_token() {
  return hash_hmac('sha256', 'nx-admin|' . ADMIN_USER, ADMIN_PASS);
}

$action = $_GET['action'] ?? '';

// ---------- LOGIN ----------
if ($action === 'login') {
  if ($_SERVER['REQUEST_METHOD'] !== 'POST') responder(405, ['erro' => 'POST']);
  $in = corpo_json();
  $u  = trim($in['usuario'] ?? '');
  $p  = (string) ($in['senha'] ?? '');
  if (hash_equals(ADMIN_USER, $u) && hash_equals(ADMIN_PASS, $p)) {
    responder(200, ['token' => admin_token()]);
  }
  usleep(500000); // freia tentativa de força bruta
  responder(401, ['erro' => 'Usuário ou senha inválidos.']);
}

// ---------- daqui pra baixo exige token ----------
$tok = $_SERVER['HTTP_X_ADMIN_TOKEN'] ?? '';
if (!hash_equals(admin_token(), (string) $tok)) {
  responder(401, ['erro' => 'Não autorizado.']);
}

if ($action !== 'data') {
  responder(404, ['erro' => 'Ação desconhecida.']);
}

// ---------- DADOS DO PAINEL ----------
$pdo = db();
$now = time();
$hoje0 = strtotime('today 00:00:00');
$vivo = $now - 60; // online = visto nos últimos 60s

$umNumero = function ($sql, $args = []) use ($pdo) {
  $st = $pdo->prepare($sql);
  $st->execute($args);
  return (int) $st->fetchColumn();
};

// limpeza leve (só quando o admin abre o painel): remove dados muito antigos
$pdo->prepare("DELETE FROM events WHERE created_at < ?")->execute([$now - 120 * 86400]);
$pdo->prepare("DELETE FROM visitors WHERE last_seen < ?")->execute([$now - 120 * 86400]);

// ---- cartões de número ----
$online       = $umNumero("SELECT COUNT(*) FROM visitors WHERE last_seen >= ?", [$vivo]);
$visTotal     = $umNumero("SELECT COUNT(*) FROM visitors");
$visHoje      = $umNumero("SELECT COUNT(*) FROM visitors WHERE first_seen >= ?", [$hoje0]);
$leadsTotal   = $umNumero("SELECT COUNT(*) FROM leads");
$leadsHoje    = $umNumero("SELECT COUNT(*) FROM leads WHERE updated_at >= ?", [$hoje0]);

// ---- funil (hoje) por tipo de evento ----
$funil = ['pageview' => 0, 'checkout' => 0, 'pix' => 0, 'cartao' => 0, 'compra' => 0];
$st = $pdo->prepare("SELECT type, COUNT(*) c FROM events WHERE created_at >= ? GROUP BY type");
$st->execute([$hoje0]);
foreach ($st->fetchAll(PDO::FETCH_ASSOC) as $r) {
  if (isset($funil[$r['type']])) $funil[$r['type']] = (int) $r['c'];
}
$comprasTotal = $umNumero("SELECT COUNT(*) FROM events WHERE type='compra'");
$pvTotal      = $umNumero("SELECT COUNT(*) FROM events WHERE type='pageview'");

// ---- pageviews por dia (últimos 7 dias) ----
$st = $pdo->prepare("SELECT strftime('%Y-%m-%d', created_at, 'unixepoch', 'localtime') d, COUNT(*) c
                     FROM events WHERE type='pageview' AND created_at >= ? GROUP BY d");
$st->execute([$now - 7 * 86400]);
$porDiaMap = [];
foreach ($st->fetchAll(PDO::FETCH_ASSOC) as $r) $porDiaMap[$r['d']] = (int) $r['c'];
$porDia = [];
for ($i = 6; $i >= 0; $i--) {
  $dia = date('Y-m-d', $now - $i * 86400);
  $porDia[] = ['dia' => date('d/m', $now - $i * 86400), 'total' => $porDiaMap[$dia] ?? 0];
}

// ---- quem está ao vivo ----
$st = $pdo->prepare("SELECT id, first_seen, last_seen, last_path, ua, ref, ip
                     FROM visitors WHERE last_seen >= ? ORDER BY last_seen DESC LIMIT 80");
$st->execute([$vivo]);
$aoVivo = array_map(function ($v) use ($now) {
  return [
    'id'        => substr($v['id'], 0, 8),
    'pagina'    => $v['last_path'] ?: '/',
    'tempo'     => max(0, $now - (int) $v['first_seen']),
    'ref'       => $v['ref'] ?: 'direto',
    'ip'        => $v['ip'],
    'ua'        => $v['ua'],
  ];
}, $st->fetchAll(PDO::FETCH_ASSOC));

// ---- leads cadastrados (com telefone capturado automaticamente) ----
$st = $pdo->prepare("SELECT l.visitor_id, l.nome, l.email, l.telefone, l.plano, l.updated_at,
                            v.last_path, v.ip, v.last_seen
                     FROM leads l LEFT JOIN visitors v ON v.id = l.visitor_id
                     ORDER BY l.updated_at DESC LIMIT 300");
$st->execute();
$leads = array_map(function ($l) use ($vivo) {
  return [
    'nome'     => $l['nome'],
    'email'    => $l['email'],
    'telefone' => $l['telefone'],
    'plano'    => $l['plano'],
    'quando'   => (int) $l['updated_at'],
    'online'   => ((int) $l['last_seen']) >= $vivo,
  ];
}, $st->fetchAll(PDO::FETCH_ASSOC));

// ---- eventos recentes ----
$st = $pdo->prepare("SELECT type, path, created_at, visitor_id FROM events ORDER BY id DESC LIMIT 60");
$st->execute();
$eventos = array_map(function ($e) {
  return [
    'tipo'    => $e['type'],
    'pagina'  => $e['path'],
    'quando'  => (int) $e['created_at'],
    'visitor' => substr($e['visitor_id'], 0, 8),
  ];
}, $st->fetchAll(PDO::FETCH_ASSOC));

responder(200, [
  'agora'        => $now,
  'cards'        => [
    'online'      => $online,
    'visHoje'     => $visHoje,
    'visTotal'    => $visTotal,
    'leadsHoje'   => $leadsHoje,
    'leadsTotal'  => $leadsTotal,
    'comprasHoje' => $funil['compra'],
    'comprasTotal' => $comprasTotal,
    'pvHoje'      => $funil['pageview'],
    'pvTotal'     => $pvTotal,
  ],
  'funil'   => $funil,
  'porDia'  => $porDia,
  'aoVivo'  => $aoVivo,
  'leads'   => $leads,
  'eventos' => $eventos,
]);
