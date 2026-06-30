<?php
// ============================================================
//  PÁGINA DE OBRIGADO — exibida após a compra
//  (Configure essa URL como "página de obrigado" no seu checkout)
// ============================================================
$suporte_whatsapp = "https://wa.me/55SEUNUMERO"; // troque pelo seu WhatsApp de suporte (ex: 5511999998888)
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Obrigada pela sua compra! — Kit Casinhas de Papel</title>
  <meta name="description" content="Compra confirmada. Verifique seu e-mail para acessar o material.">
  <meta name="robots" content="noindex"> <!-- página interna, não indexar -->
  <meta name="theme-color" content="#2DC78C">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="assets/css/style.css">

  <style>
    .obrigado-wrap{
      min-height:100vh;
      display:flex;
      align-items:center;
      justify-content:center;
      padding:40px 20px;
      background:linear-gradient(160deg,#ffffff 0%,#fff0f5 100%);
      position:relative;
      overflow:hidden;
    }
    .obrigado-wrap::before,.obrigado-wrap::after{
      content:'';position:absolute;border-radius:50%;filter:blur(70px);opacity:.5;
    }
    .obrigado-wrap::before{width:300px;height:300px;background:#2DC78C;top:-110px;left:-90px;}
    .obrigado-wrap::after{width:320px;height:320px;background:#FF4D8D;bottom:-120px;right:-100px;}
    .obrigado-card{
      position:relative;z-index:1;
      background:#fff;border-radius:24px;
      box-shadow:0 18px 50px rgba(0,0,0,.12);
      max-width:560px;width:100%;text-align:center;
      padding:48px 32px;
    }
    .obrigado-card .icone{font-size:4rem;margin-bottom:10px;}
    .obrigado-card h1{
      font-size:1.7rem;font-weight:800;text-transform:uppercase;
      margin-bottom:16px;line-height:1.25;
    }
    .obrigado-card h1 .destaque-rosa{color:#FF4D8D;}
    .obrigado-card p{color:#5a5a6a;font-size:1.05rem;margin-bottom:18px;}
    .obrigado-passos{
      text-align:left;background:#FFF5F9;border-radius:14px;
      padding:20px 22px;margin:24px 0;
    }
    .obrigado-passos li{margin-bottom:10px;font-size:.98rem;}
    .obrigado-passos li:last-child{margin-bottom:0;}
  </style>
</head>
<body>

<div class="obrigado-wrap">
  <main class="obrigado-card">
    <div class="icone">🎉</div>
    <h1>Obrigada pela sua <span class="destaque-rosa">compra!</span></h1>
    <p><strong>Pagamento confirmado com sucesso.</strong> Seu Kit Casinhas de Papel já está a caminho.</p>

    <ul class="obrigado-passos">
      <li>📧 <strong>Verifique seu e-mail</strong> — enviamos o link de acesso ao PDF (chega em segundos).</li>
      <li>📂 Não encontrou? Olhe nas abas <strong>Promoções</strong> e <strong>Spam/Lixo eletrônico</strong>.</li>
      <li>🖨️ Imprima em folha sulfite A4 comum e comece a diversão!</li>
    </ul>

    <a class="btn btn-verde btn-grande" href="<?= htmlspecialchars($suporte_whatsapp) ?>"
       target="_blank" rel="noopener">💬 Falar com o Suporte no WhatsApp</a>

    <p style="margin-top:24px;font-size:.85rem;opacity:.7;">
      © <?= date('Y') ?> Kit Casinhas de Papel. Todos os direitos reservados.
    </p>
  </main>
</div>

</body>
</html>
