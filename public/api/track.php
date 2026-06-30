<?php
// ============================================================
//  Recebe os eventos do site (analytics próprio / first-party).
//  POST JSON: { visitor, type, path, ref, meta?, lead? }
//
//  Para NÃO encher o servidor de log:
//   - "ping" (presença ao vivo) só atualiza o last_seen do visitante;
//   - "lead" só atualiza a tabela de leads (não vira evento);
//   - apenas pageview e eventos de funil viram linha em "events".
// ============================================================
require_once __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  responder(405, ['erro' => 'POST']);
}

$in  = corpo_json();
$vid = trim($in['visitor'] ?? '');
if ($vid === '' || strlen($vid) > 64) {
  responder(200, ['ok' => 0]); // ignora silenciosamente
}

$type = preg_replace('/[^a-z_]/', '', strtolower($in['type'] ?? 'pageview'));
$path = mb_substr(trim($in['path'] ?? ''), 0, 255);
$ref  = mb_substr(trim($in['ref'] ?? ''), 0, 255);
$now  = time();

$ipRaw = $_SERVER['HTTP_CF_CONNECTING_IP'] ?? ($_SERVER['HTTP_X_FORWARDED_FOR'] ?? ($_SERVER['REMOTE_ADDR'] ?? ''));
$ip    = mb_substr(trim(explode(',', $ipRaw)[0]), 0, 45);
$ua    = mb_substr($_SERVER['HTTP_USER_AGENT'] ?? '', 0, 255);

// extrai utm_source do path (se houver)
$utm = '';
if (strpos($path, 'utm_source=') !== false) {
  $qs = parse_url($path, PHP_URL_QUERY);
  parse_str($qs ?? '', $p);
  $utm = mb_substr($p['utm_source'] ?? '', 0, 60);
}

$pdo = db();

// upsert do visitante (compatível com SQLite antigo: INSERT OR IGNORE + UPDATE)
$pdo->prepare("INSERT OR IGNORE INTO visitors (id, first_seen, last_seen, last_path, ua, ref, utm, ip)
               VALUES (?,?,?,?,?,?,?,?)")
    ->execute([$vid, $now, $now, $path, $ua, $ref, $utm, $ip]);
$pdo->prepare("UPDATE visitors SET last_seen=?, last_path=?, ip=? WHERE id=?")
    ->execute([$now, $path, $ip, $vid]);

if ($type === 'lead') {
  $lead  = is_array($in['lead'] ?? null) ? $in['lead'] : [];
  $nome  = mb_substr(trim($lead['nome'] ?? ''), 0, 120);
  $email = mb_substr(trim($lead['email'] ?? ''), 0, 160);
  $tel   = mb_substr(trim($lead['telefone'] ?? ''), 0, 40);
  $plano = mb_substr(trim($lead['plano'] ?? ''), 0, 60);
  if ($nome !== '' || $email !== '' || $tel !== '') {
    $pdo->prepare("INSERT OR IGNORE INTO leads (visitor_id, updated_at) VALUES (?,?)")
        ->execute([$vid, $now]);
    $pdo->prepare("UPDATE leads SET nome=?, email=?, telefone=?, plano=?, updated_at=? WHERE visitor_id=?")
        ->execute([$nome, $email, $tel, $plano, $now, $vid]);
  }
} elseif ($type !== 'ping') {
  // pageview + eventos de funil (checkout, pix, cartao, compra)
  $meta = isset($in['meta']) ? mb_substr(json_encode($in['meta'], JSON_UNESCAPED_UNICODE), 0, 255) : null;
  $pdo->prepare("INSERT INTO events (visitor_id, type, path, meta, created_at) VALUES (?,?,?,?,?)")
      ->execute([$vid, $type, $path, $meta, $now]);
}

responder(200, ['ok' => 1]);
