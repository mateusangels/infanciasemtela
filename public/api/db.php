<?php
// ============================================================
//  Banco de dados leve em arquivo (SQLite) para o analytics.
//  - WAL ligado: leituras não travam escritas (menos "lock").
//  - busy_timeout: espera em vez de dar erro se houver concorrência.
//  O arquivo .sqlite é bloqueado pelo .htaccess (não é servido).
// ============================================================
date_default_timezone_set('America/Sao_Paulo');

function db() {
  static $pdo = null;
  if ($pdo) return $pdo;

  $arquivo = __DIR__ . '/dados.sqlite';
  $pdo = new PDO('sqlite:' . $arquivo);
  $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
  $pdo->exec('PRAGMA journal_mode = WAL;');
  $pdo->exec('PRAGMA synchronous = NORMAL;');
  $pdo->exec('PRAGMA busy_timeout = 4000;');

  $pdo->exec("CREATE TABLE IF NOT EXISTS visitors (
    id TEXT PRIMARY KEY,
    first_seen INTEGER,
    last_seen INTEGER,
    last_path TEXT,
    ua TEXT,
    ref TEXT,
    utm TEXT,
    ip TEXT
  )");
  $pdo->exec("CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    visitor_id TEXT,
    type TEXT,
    path TEXT,
    meta TEXT,
    created_at INTEGER
  )");
  $pdo->exec("CREATE INDEX IF NOT EXISTS idx_events_created ON events(created_at)");
  $pdo->exec("CREATE INDEX IF NOT EXISTS idx_events_type ON events(type)");
  $pdo->exec("CREATE TABLE IF NOT EXISTS leads (
    visitor_id TEXT PRIMARY KEY,
    nome TEXT,
    email TEXT,
    telefone TEXT,
    plano TEXT,
    updated_at INTEGER
  )");
  // controle de entregas (idempotência do e-mail automático)
  $pdo->exec("CREATE TABLE IF NOT EXISTS entregas (
    payment_id TEXT PRIMARY KEY,
    email TEXT,
    sent_at INTEGER
  )");

  return $pdo;
}
