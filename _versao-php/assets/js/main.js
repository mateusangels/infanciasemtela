/* ============================================================
   KIT CASINHAS DE PAPEL — main.js
   JavaScript puro (sem jQuery): accordion do FAQ + scroll suave.
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Accordion do FAQ ---------- */
  var itens = document.querySelectorAll('.acc-item');

  itens.forEach(function (item) {
    var botao    = item.querySelector('.acc-pergunta');
    var resposta = item.querySelector('.acc-resposta');

    botao.addEventListener('click', function () {
      var estaAberto = item.classList.contains('ativo');

      // Fecha todos os outros (comportamento de accordion clássico)
      itens.forEach(function (outro) {
        outro.classList.remove('ativo');
        var r = outro.querySelector('.acc-resposta');
        if (r) r.style.maxHeight = null;
      });

      // Abre o clicado (se já não estava aberto)
      if (!estaAberto) {
        item.classList.add('ativo');
        resposta.style.maxHeight = resposta.scrollHeight + 'px';
      }
    });
  });

  /* ---------- Scroll suave para links internos (âncoras #) ---------- */
  var ancoras = document.querySelectorAll('a[href^="#"]');

  ancoras.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var alvoId = this.getAttribute('href');
      if (alvoId === '#' || alvoId.length < 2) return;

      var alvo = document.querySelector(alvoId);
      if (alvo) {
        e.preventDefault();
        alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
