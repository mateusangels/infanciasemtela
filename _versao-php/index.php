<?php
// ============================================================
//  CONFIGURAÇÕES DO SITE  —  edite SOMENTE este bloco
// ============================================================
$link_vip    = "https://SEU-LINK-DE-CHECKOUT-VIP-AQUI";    // Pacote Completo VIP
$link_basico = "https://SEU-LINK-DE-CHECKOUT-BASICO-AQUI"; // Pacote Básico
$pixel_meta  = ""; // ID do Pixel do Facebook (ex: 1234567890). Deixe "" para desativar.
$gtag_id     = ""; // ID do Google Analytics 4 (ex: G-XXXXXXXX). Deixe "" para desativar.

// Dados de SEO / compartilhamento
$site_title  = "Kit Casinhas de Papel — Tire sua filha do celular com diversão";
$site_desc   = "Super Kit Premium com 10 Casinhas de Boneca Interativas em Papel. Acesso imediato ao PDF após a compra. Diversão, foco e imaginação para a sua filha.";
$og_image    = "assets/images/hero-produto.jpg"; // imagem de compartilhamento (1200x630 ideal)
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- ===== SEO básico ===== -->
  <title><?= htmlspecialchars($site_title) ?></title>
  <meta name="description" content="<?= htmlspecialchars($site_desc) ?>">
  <meta property="og:type" content="website">
  <meta property="og:title" content="<?= htmlspecialchars($site_title) ?>">
  <meta property="og:description" content="<?= htmlspecialchars($site_desc) ?>">
  <meta property="og:image" content="<?= htmlspecialchars($og_image) ?>">
  <meta name="theme-color" content="#FF1A6C">

  <!-- ===== CSS crítico inline (carregamento rápido) ===== -->
  <style>
    body{margin:0;font-family:'Poppins',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#fff;color:#2a2a3a}
    .topbar{background:linear-gradient(135deg,#2DC78C,#25B07D);color:#fff;text-align:center;font-weight:700;text-transform:uppercase;font-size:.8rem;letter-spacing:1px;padding:8px 12px}
  </style>

  <!-- ===== Folha de estilo principal ===== -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="assets/css/style.css">

<?php if (!empty($pixel_meta)): ?>
  <!-- ===== Meta Pixel ===== -->
  <script>
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '<?= htmlspecialchars($pixel_meta) ?>');
    fbq('track', 'PageView');
  </script>
  <noscript><img height="1" width="1" style="display:none"
    src="https://www.facebook.com/tr?id=<?= htmlspecialchars($pixel_meta) ?>&ev=PageView&noscript=1"/></noscript>
<?php endif; ?>

<?php if (!empty($gtag_id)): ?>
  <!-- ===== Google Analytics (GA4) ===== -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=<?= htmlspecialchars($gtag_id) ?>"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '<?= htmlspecialchars($gtag_id) ?>');
  </script>
<?php endif; ?>
</head>
<body>

<!-- ============================================================
     SEÇÃO 0 — TOP BAR
     ============================================================ -->
<div class="topbar">⭐ NOVA TENDÊNCIA PEDAGÓGICA 2026 ⭐</div>

<!-- ============================================================
     SEÇÃO 1 — HERO
     ============================================================ -->
<header class="hero">
  <div class="container">
    <h1>
      A MANEIRA MAIS <span class="destaque-rosa">INTELIGENTE</span> E
      <span class="destaque-vermelho">ECONÔMICA</span> DE SUBSTITUIR O CELULAR
      POR PURA DIVERSÃO, SEM CAUSAR CHORO.
    </h1>

    <div class="hero-sub-card">
      <strong>Super Kit Premium com 10 Casinhas de Boneca Interativas em Papel.</strong>
      Transforme simples folhas sulfite em horas de desenvolvimento, foco e pura
      imaginação para a sua filha.
    </div>

    <!-- TROQUE A IMAGEM: assets/images/hero-produto.jpg (recomendado 800x600) -->
    <img class="hero-img" loading="lazy"
         src="https://placehold.co/800x600/FF4D8D/ffffff?text=Foto+do+Produto%0A(hero-produto.jpg)"
         alt="Kit de casinhas de boneca em papel montadas e coloridas">

    <div class="hero-cta-wrap">
      <a class="btn btn-rosa btn-grande pulsar" href="<?= htmlspecialchars($link_vip) ?>"
         target="_blank" rel="noopener">
        👉 QUERO TIRAR MINHA FILHA DO CELULAR
      </a>
      <div>
        <span class="badge-acesso">✅ ACESSO IMEDIATO AO PDF LOGO APÓS A COMPRA.</span>
      </div>
    </div>
  </div>
</header>

<!-- ============================================================
     SEÇÃO 2 — DEPOIMENTOS / PROVA SOCIAL
     ============================================================ -->
<section class="depoimentos">
  <div class="container">
    <span class="badge badge-verde badge-topo">💬 Depoimentos reais de mães</span>
    <h2 class="titulo-secao">O FIM DAS BRIGAS PELO CELULAR 📵✨</h2>
    <p class="subtitulo-secao">
      Não acredite apenas em mim. Veja o que as mamães estão mandando no nosso
      WhatsApp de suporte após imprimirem o material:
    </p>

    <div class="grade-depoimentos">

      <!-- Depoimento 1 -->
      <article class="card-whats">
        <div class="whats-header">
          <!-- TROQUE A IMAGEM: assets/images/avatar-1.jpg (80x80) -->
          <img class="whats-foto" loading="lazy"
               src="https://placehold.co/80x80/FF4D8D/ffffff?text=JC" alt="Juliana Costa">
          <div class="whats-info">
            <div class="nome">Juliana Costa</div>
            <div class="status">online</div>
          </div>
          <div class="whats-acoes">📞 📹</div>
        </div>
        <div class="whats-corpo">
          <div class="balao balao-suporte">Oi Juliana! Sua filha gostou do material? 😊<span class="hora">14:22</span></div>
          <div class="balao balao-cliente">Oii, tudo bem Pedro? Minha filhas gostaram muitoooo, elas não querem nem saber do celular mais kkk. Graças a Deus, elas passam o dia todo brincando com as bonequinhas e as casinhas ❤️<span class="hora">14:25</span></div>
        </div>
        <!-- TROQUE A IMAGEM: assets/images/depoimento-1.jpg (400x200) -->
        <img class="whats-foto-crianca" loading="lazy"
             src="https://placehold.co/400x200/FFC93C/ffffff?text=Crianca+brincando" alt="Criança brincando com as casinhas">
      </article>

      <!-- Depoimento 2 -->
      <article class="card-whats">
        <div class="whats-header">
          <img class="whats-foto" loading="lazy"
               src="https://placehold.co/80x80/2DC78C/ffffff?text=JM" alt="Julia Matarazzo">
          <div class="whats-info">
            <div class="nome">Julia Matarazzo</div>
            <div class="status">digitando…</div>
          </div>
          <div class="whats-acoes">📞 📹</div>
        </div>
        <div class="whats-corpo">
          <div class="balao balao-suporte">Que bom te ver por aqui! Como foi a montagem? 🏠<span class="hora">09:10</span></div>
          <div class="balao balao-cliente">Pedro, vocês estão de parabéns viu, tudo muito bem feito os vídeos ques vocês mandam ensinando a montar tiram todas as dúvidas, minha filha deixou o computador de lado, tudo isso graças a esse kit maravilhoso que vocês criaram<span class="hora">09:14</span></div>
        </div>
        <img class="whats-foto-crianca" loading="lazy"
             src="https://placehold.co/400x200/6EC6FF/ffffff?text=Crianca+brincando" alt="Criança montando o kit">
      </article>

      <!-- Depoimento 3 -->
      <article class="card-whats">
        <div class="whats-header">
          <img class="whats-foto" loading="lazy"
               src="https://placehold.co/80x80/FF5733/ffffff?text=SS" alt="Silvia Santos">
          <div class="whats-info">
            <div class="nome">Silvia Santos</div>
            <div class="status">online</div>
          </div>
          <div class="whats-acoes">📞 📹</div>
        </div>
        <div class="whats-corpo">
          <div class="balao balao-suporte">Oi Silvia! Conta pra gente, deu certo aí? 🥰<span class="hora">17:48</span></div>
          <div class="balao balao-cliente">Oeee Pedro, minhas filhas estão a horas brincando, no início achei que não ia dar certo, mas os vídeos que vocês mandam ensinam certinho a montar, muitoooo obrigado por fazer um material tão lindo e intuitivo<span class="hora">17:52</span></div>
        </div>
        <img class="whats-foto-crianca" loading="lazy"
             src="https://placehold.co/400x200/FF4D8D/ffffff?text=Crianca+brincando" alt="Crianças brincando juntas">
      </article>

      <!-- Depoimento 4 -->
      <article class="card-whats">
        <div class="whats-header">
          <img class="whats-foto" loading="lazy"
               src="https://placehold.co/80x80/FFC93C/ffffff?text=MA" alt="Mariana">
          <div class="whats-info">
            <div class="nome">Mariana</div>
            <div class="status">online</div>
          </div>
          <div class="whats-acoes">📞 📹</div>
        </div>
        <div class="whats-corpo">
          <div class="balao balao-suporte">Oi Mariana, conseguiu montar a primeira casinha? 😄<span class="hora">11:03</span></div>
          <div class="balao balao-cliente">Oi, nossa amei demais. Minha filha já montou, foi muito fácil. Ela está apaixonada nas bonequinhas, finalmente encontrei algo que tire ela do celular.<span class="hora">11:09</span></div>
        </div>
        <img class="whats-foto-crianca" loading="lazy"
             src="https://placehold.co/400x200/2DC78C/ffffff?text=Crianca+brincando" alt="Criança apaixonada pelas bonecas">
      </article>

    </div>

    <div class="text-center">
      <a class="btn btn-verde btn-grande" href="<?= htmlspecialchars($link_vip) ?>"
         target="_blank" rel="noopener">
        📱 Quero Ver Minha Filha Assim Também ⬇️
      </a>
    </div>
  </div>
</section>

<!-- ============================================================
     SEÇÃO 3 — GALERIA DO PRODUTO
     ============================================================ -->
<section class="galeria">
  <div class="container">
    <h2 class="titulo-secao">VEJA O MUNDO MÁGICO QUE VOCÊ VAI ENTREGAR NAS MÃOS DELA HOJE:</h2>
    <p class="subtitulo-secao">
      Casinhas ultra-detalhadas, coloridas e 100% interativas. Com móveis, bonecas
      e roupas em formato de bolsinhos e recortes para criar histórias infinitas.
    </p>

    <!-- TROQUE AS IMAGENS: assets/images/galeria-1.jpg ... galeria-5.jpg (600x480) -->
    <div class="galeria-scroll">
      <div class="galeria-item">
        <span class="galeria-label">Kit completo da Casinha Trailer</span>
        <img loading="lazy" src="https://placehold.co/600x480/FF4D8D/ffffff?text=galeria-1.jpg" alt="Casinha trailer montada">
      </div>
      <div class="galeria-item">
        <span class="galeria-label">Muito fácil de montar</span>
        <img loading="lazy" src="https://placehold.co/600x480/2DC78C/ffffff?text=galeria-2.jpg" alt="Casinha de papel colorida">
      </div>
      <div class="galeria-item">
        <span class="galeria-label">Móveis e acessórios</span>
        <img loading="lazy" src="https://placehold.co/600x480/6EC6FF/ffffff?text=galeria-3.jpg" alt="Móveis em papel">
      </div>
      <div class="galeria-item">
        <span class="galeria-label">Bonecas interativas</span>
        <img loading="lazy" src="https://placehold.co/600x480/FFC93C/ffffff?text=galeria-4.jpg" alt="Bonecas de papel com roupas">
      </div>
      <div class="galeria-item">
        <span class="galeria-label">Roupinhas e recortes</span>
        <img loading="lazy" src="https://placehold.co/600x480/FF5733/ffffff?text=galeria-5.jpg" alt="Roupinhas de papel">
      </div>
    </div>
  </div>
</section>

<!-- ============================================================
     SEÇÃO 4 — BENEFÍCIOS
     ============================================================ -->
<section class="beneficios">
  <div class="container">
    <h2 class="titulo-secao">A FERRAMENTA PERFEITA PARA VOCÊ QUE DESEJA:</h2>

    <div class="grade-beneficios">
      <article class="card-beneficio borda-rosa">
        <div class="icone-circulo ico-rosa">📱</div>
        <h3>Desintoxicação digital sem estresse</h3>
        <p>Esqueça os gritos ao tirar o tablet. Nossas casinhas ativam o sistema de
        recompensa do cérebro de forma analógica e saudável. O hiperfoco acontece naturalmente.</p>
      </article>

      <article class="card-beneficio borda-azul">
        <div class="icone-circulo ico-azul">🧠</div>
        <h3>Acelerar o desenvolvimento motor</h3>
        <p>Muito além de brincar. O ato de recortar, dobrar nas linhas certas e colar
        desenvolve a coordenação motora fina, habilidade essencial para uma boa alfabetização.</p>
      </article>

      <article class="card-beneficio borda-verde">
        <div class="icone-circulo ico-verde">🐷</div>
        <h3>Economia inteligente</h3>
        <p>Brinquedos de plástico custam fortunas e quebram na mesma semana. O nosso
        arquivo PDF é eterno. Rasgou ou amassou? É só imprimir de novo por centavos.</p>
      </article>

      <article class="card-beneficio borda-amarelo">
        <div class="icone-circulo ico-amarelo">🤍</div>
        <h3>Criar memórias</h3>
        <p>Veja sua filha orgulhosa dizendo "fui eu que fiz!", enquanto você ganha aquele
        tempo livre precioso para tomar um café quente ou adiantar o trabalho.</p>
      </article>
    </div>
  </div>
</section>

<!-- ============================================================
     SEÇÃO 5 — O QUE VOCÊ RECEBE
     ============================================================ -->
<section class="recebe">
  <div class="container">
    <h2 class="titulo-secao">VOCÊ RECEBE TUDO ISSO NO KIT PRINCIPAL 😍</h2>
    <p class="subtitulo-secao">
      Receba hoje a maior e mais completa coleção de moldes para montagem imediata.
    </p>

    <div class="checklist">
      <div class="checklist-item"><span class="check">✅</span> 10 Modelos Inéditos de Casinhas Realistas</div>
      <div class="checklist-item"><span class="check">✅</span> Bonecas Exclusivas e Interativas</div>
      <div class="checklist-item"><span class="check">✅</span> Dezenas de Acessórios, Móveis e Roupinhas</div>
      <div class="checklist-item"><span class="check">✅</span> Arquivos PDF de Alta Resolução</div>
      <div class="checklist-item"><span class="check">✅</span> Licença de impressão ilimitada (pessoal)</div>
    </div>

    <!-- TROQUE A IMAGEM: assets/images/kit-completo.jpg (800x600) -->
    <img class="img-grande" loading="lazy"
         src="https://placehold.co/800x600/FF1A6C/ffffff?text=Kit+Completo%0A(kit-completo.jpg)"
         alt="Visão geral de tudo que está incluído no kit">
  </div>
</section>

<!-- ============================================================
     SEÇÃO 6 — BÔNUS
     ============================================================ -->
<section class="bonus">
  <div class="container">
    <h2 class="titulo-secao">E AINDA TEM MAIS 🎁</h2>
    <p class="subtitulo-secao">Comprando hoje você leva estes presentes:</p>

    <div class="grade-bonus">
      <article class="card-bonus">
        <span class="badge-gratis">Grátis</span>
        <div class="bonus-ico">🧜</div>
        <div>
          <h3>#Bônus 01: Kit Sereia do Fundo do Mar</h3>
          <p class="valor"><s>Valor: R$ 19,90</s> | Hoje: <span class="gratis">GRÁTIS</span></p>
          <p>Um cenário completo e roupinhas aquáticas para expandir a brincadeira.</p>
        </div>
      </article>

      <article class="card-bonus">
        <span class="badge-gratis">Grátis</span>
        <div class="bonus-ico">👩‍⚕️</div>
        <div>
          <h3>#Bônus 02: Kit Profissões (Médica e Professora)</h3>
          <p class="valor"><s>Valor: R$ 19,90</s> | Hoje: <span class="gratis">GRÁTIS</span></p>
          <p>Incentive grandes sonhos com acessórios e jalecos para as bonecas.</p>
        </div>
      </article>

      <article class="card-bonus">
        <span class="badge-gratis">Grátis</span>
        <div class="bonus-ico">👗</div>
        <div>
          <h3>#Bônus 03: O Camarim e Guarda-Roupa Extra</h3>
          <p class="valor"><s>Valor: R$ 14,90</s> | Hoje: <span class="gratis">GRÁTIS</span></p>
          <p>Dezenas de vestidos, laços e sapatos extras para as bonecas base.</p>
        </div>
      </article>

      <article class="card-bonus">
        <span class="badge-gratis">Grátis</span>
        <div class="bonus-ico">🎬</div>
        <div>
          <h3>#Bônus 04: Vídeo-Aula: A Montagem Perfeita</h3>
          <p class="valor"><s>Valor: R$ 29,90</s> | Hoje: <span class="gratis">GRÁTIS</span></p>
          <p>O segredo revelado em vídeo de como plastificar com durex e usar o velcro
          para a casinha durar meses intacta.</p>
        </div>
      </article>
    </div>
  </div>
</section>

<!-- ============================================================
     SEÇÃO 7 — PREÇOS / PLANOS
     ============================================================ -->
<section class="precos" id="planos">
  <div class="container">
    <h2 class="titulo-secao">ESCOLHA O MELHOR PACOTE PARA SUA FILHA ⬇️</h2>

    <div class="grade-precos">

      <!-- CARD 1 — BÁSICO -->
      <article class="card-preco card-basico">
        <h3>Pacote Básico</h3>
        <p class="preco-sub">Apenas o Kit de 6 Casinhas em PDF.</p>
        <ul>
          <li class="item-no"><span class="ic-no">✗</span> Sem os Bônus</li>
          <li class="item-no"><span class="ic-no">✗</span> Sem a Vídeo-Aula</li>
        </ul>
        <div class="preco-valor">
          <span class="label-por">Por Apenas:</span>
          <span class="valor-grande">R$ 16,90</span>
        </div>
        <a class="btn btn-outline btn-bloco" href="<?= htmlspecialchars($link_basico) ?>"
           target="_blank" rel="noopener">Quero Apenas o Básico</a>
      </article>

      <!-- CARD 2 — VIP (destaque) -->
      <article class="card-preco card-vip">
        <span class="badge-mais-vendido">Mais Vendido</span>
        <h3>Pacote Completo VIP</h3>
        <p class="preco-sub">Tudo que sua filha precisa, com todos os bônus.</p>
        <ul>
          <li><span class="ic-ok">✅</span> Kit das 10 Casinhas Premium</li>
          <li><span class="ic-ok">✅</span> Bônus 1: Kit Sereia</li>
          <li><span class="ic-ok">✅</span> Bônus 2: Kit Profissões</li>
          <li><span class="ic-ok">✅</span> Bônus 3: Camarim e Guarda-Roupa</li>
          <li><span class="ic-ok">✅</span> Bônus 4: Vídeo-Aula de Montagem</li>
          <li><span class="ic-ok">✅</span> Bônus 5: Garantia de 30 dias</li>
        </ul>
        <div class="preco-valor">
          <span class="de"><s>De: R$ 129,00</s></span>
          <span class="valor-grande">R$ 29,00</span>
          <span class="economia">Você economiza R$ 100,00 hoje!</span>
        </div>
        <a class="btn btn-rosa btn-bloco pulsar" href="<?= htmlspecialchars($link_vip) ?>"
           target="_blank" rel="noopener">👉 QUERO O PACOTE COMPLETO + BÔNUS</a>
      </article>

    </div>
  </div>
</section>

<!-- ============================================================
     SEÇÃO 8 — FAQ (Accordion)
     ============================================================ -->
<section class="faq">
  <div class="container">
    <h2 class="titulo-secao">Perguntas Frequentes</h2>

    <div class="accordion">
      <div class="acc-item">
        <button class="acc-pergunta" type="button">
          Minha filha consegue montar sozinha? <span class="seta">⌄</span>
        </button>
        <div class="acc-resposta"><div class="acc-resposta-inner">
          O recorte e a montagem das peças menores exigem a supervisão de um adulto
          (é um ótimo momento em família!), mas após montado, ela brincará de forma
          100% independente.
        </div></div>
      </div>

      <div class="acc-item">
        <button class="acc-pergunta" type="button">
          Qual papel eu preciso? <span class="seta">⌄</span>
        </button>
        <div class="acc-resposta"><div class="acc-resposta-inner">
          Folha sulfite comum (A4) já serve! Na nossa vídeo-aula bônus, ensinamos o
          truque de usar fita adesiva para deixar qualquer papel super resistente.
        </div></div>
      </div>

      <div class="acc-item">
        <button class="acc-pergunta" type="button">
          Posso imprimir mais de uma vez? <span class="seta">⌄</span>
        </button>
        <div class="acc-resposta"><div class="acc-resposta-inner">
          Sim! O arquivo é seu para sempre. Se a criança rasgar ou perder uma pecinha,
          basta imprimir aquela página novamente.
        </div></div>
      </div>

      <div class="acc-item">
        <button class="acc-pergunta" type="button">
          É seguro comprar? <span class="seta">⌄</span>
        </button>
        <div class="acc-resposta"><div class="acc-resposta-inner">
          Totalmente. Seu pagamento é processado em ambiente criptografado e o PDF é
          enviado automaticamente para o seu e-mail em segundos.
        </div></div>
      </div>
    </div>
  </div>
</section>

<!-- ============================================================
     SEÇÃO 9 — GARANTIA
     ============================================================ -->
<section class="garantia">
  <div class="container">
    <div class="card-garantia">
      <div class="escudo">🛡️</div>
      <h2>Garantia Blindada de 7 Dias</h2>
      <p>
        Baixe o material, imprima e faça o teste. Se você achar que a qualidade não é
        surpreendente, nós devolvemos o valor integral. Risco zero.
      </p>
    </div>
  </div>
</section>

<!-- ============================================================
     RODAPÉ
     ============================================================ -->
<footer class="rodape">
  <p class="aviso">
    Pirataria é Crime. Proibida a comercialização e distribuição deste material fora
    desta página oficial.
  </p>
  <p class="copy">© <?= date('Y') ?> Kit Casinhas de Papel. Todos os direitos reservados.</p>
</footer>

<script src="assets/js/main.js"></script>
</body>
</html>
