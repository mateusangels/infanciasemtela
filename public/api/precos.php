<?php
// ============================================================
//  Entrega os preços para o site (assim dá pra mudar preço só
//  editando o config.php, sem precisar subir zip de novo).
//  Se um preço não estiver definido no config.php, devolve null
//  e o site usa o valor padrão embutido.
// ============================================================
require_once __DIR__ . '/_bootstrap.php';

responder(200, [
  'vip'    => defined('PRECO_VIP')    ? round((float) PRECO_VIP, 2)    : null,
  'basico' => defined('PRECO_BASICO') ? round((float) PRECO_BASICO, 2) : null,
  'promo'  => defined('PRECO_PROMO')  ? round((float) PRECO_PROMO, 2)  : null,
  'bumps'  => (defined('PRECO_BUMPS') && is_array(PRECO_BUMPS)) ? PRECO_BUMPS : null,
  'pixel'  => (defined('FB_PIXEL') && FB_PIXEL !== '') ? FB_PIXEL : null,
]);
