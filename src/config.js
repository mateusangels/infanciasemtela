// ============================================================
//  CONFIGURAÇÕES DO SITE  —  edite SOMENTE este arquivo
// ============================================================
import bumpCopa from './assets/imgs/bump-copa.png'
import bumpBiblicos from './assets/imgs/bump-biblicos.png'
import bumpExperimentos from './assets/imgs/bump-experimentos.png'

export const config = {
  // Para onde os botões de compra levam (a página de checkout própria).
  // Enquanto o checkout não existe, use "#planos" ou o link provisório.
  linkVip:    "/checkout?plano=vip",
  linkBasico: "/checkout?plano=basico",

  // ----- Mercado Pago -----
  // ✅ SÓ a Public Key pode ficar aqui (é pública, vai pro navegador).
  // 🚀 PRODUÇÃO — Public Key do app 552061758519376 (par do Access Token de produção):
  mpPublicKey: "APP_USR-f5c556a5-e000-46ea-b378-b951cef49d21",
  // ⛔ NUNCA coloque aqui: Access Token, Client Secret ou Client ID.
  //    Esses são SEGREDOS e ficam só no servidor (backend), em variáveis
  //    de ambiente. Se entrarem no frontend, qualquer um consegue cobrar
  //    e reembolsar na sua conta.

  // WhatsApp de suporte (usado na página de obrigado).
  suporteWhatsapp: "https://wa.me/5561998221210",

  // ----- Entrega (o que o cliente recebe após a compra) -----
  entrega: {
    whatsapp: "5561998221210", // só números, formato internacional
    // Pastas oficiais no Google Drive liberadas na página de "Compra Aprovada"
    // Quais pastas cada plano recebe (id das pastas abaixo)
    porPlano: {
      basico: ["principais"],
      vip:    ["principais", "bonus", "copa", "biblicos"],
    },
    // Cada order bump marcado adiciona a pasta correspondente
    bumpPastas: {
      "album-copa":      "copa",
      "livros-biblicos": "biblicos",
      "experimentos":    "experimentos",
    },
    // Se a pessoa levou TUDO (VIP + os 3 bumps), entrega só este pacotão
    pastaTudo: "tudo",
    pastas: [
      {
        id: "principais",
        nome: "Casinhas Principais",
        icon: "🏠",
        resumo: "Todas as casinhas pra montar + o guia de como colar e cortar.",
        url: "https://drive.google.com/drive/folders/1iXuOgselrJu_BFxa6z7tdcett_INv89y?usp=sharing",
        itens: [
          "📌 Comece por aqui (guia inicial)",
          "✂️ Como colar e cortar (passo a passo)",
          "Kit Casinhas Família",
          "Kit Casa Gatinho",
          "Kit Casa Trailer",
          "Kit Casinha Unicórnio",
          "Kit Bailarina + Bailarina 01",
          "Casa Donuts",
          "Kit Casinha Maquiagem",
        ],
      },
      {
        id: "bonus",
        nome: "Casinhas Bônus",
        icon: "🎁",
        resumo: "Casinhas extras + bonecas e roupinhas pra brincar ainda mais.",
        url: "https://drive.google.com/drive/folders/1O7AQowdHYvaDNSlICj35_Vq5PQfupvDM?usp=sharing",
        itens: [
          "Bonecas e roupas extras",
          "Kit Bônus",
          "Kit Casa Patinho",
          "Kit Casinha Dog House",
          "Kit Mercadinho",
          "Kit Sereia",
        ],
      },
      {
        id: "copa",
        nome: "Álbum Copa do Mundo Kids",
        icon: "⚽",
        resumo: "Álbum completo, +400 figurinhas, cartas, livro de colorir e mais.",
        url: "https://drive.google.com/drive/folders/1iIi_a2xzmieZ7ne26vQHOL3yE3P8Lsaa?usp=sharing",
        itens: [
          "Álbum de Figurinhas Completo",
          "+400 Figurinhas Colecionáveis",
          "Álbum + Figurinhas de Estádios",
          "Cartas de Jogadores Premium",
          "Certificado de Colecionador",
          "Livro de Colorir",
          "Livro de Receitas para Crianças",
          "Mascotes das seleções para colorir",
        ],
      },
      {
        id: "biblicos",
        nome: "Mini Livros Bíblicos",
        icon: "📖",
        resumo: "Temas bíblicos em livrinhos para colorir.",
        url: "https://drive.google.com/drive/folders/1Pszm08fhOKzzW9FUJYepSPh33mrKUOm0?usp=sharing",
        itens: [
          "Temas Bíblicos — Livros para colorir",
        ],
      },
      {
        id: "experimentos",
        nome: "150 Experimentos Científicos Kids",
        icon: "🔬",
        resumo: "150 experimentos simples e seguros pra fazer em casa.",
        url: "https://drive.google.com/drive/folders/1gH5sZk59c-l6Q4r4kL1SkVCSFPyTQs73?usp=sharing",
        itens: [
          "PDF com 150 experimentos",
          "Seguros e fáceis de fazer em casa",
        ],
      },
      {
        id: "tudo",
        nome: "Pacote Completo — Tudo Junto",
        icon: "🎁",
        resumo: "Tudo o que você comprou reunido em uma pasta só.",
        url: "https://drive.google.com/drive/folders/1LMhLKXAxufg9bxYFna3V7e84lr1jutXc?usp=sharing",
        itens: [
          "Todas as casinhas + bônus",
          "Álbum Copa, Bíblicos e Experimentos",
          "Tudo reunido num lugar só 💛",
        ],
      },
    ],
  },

  // Rastreamento (deixe "" para desativar)
  pixelMeta: "", // ID do Pixel do Facebook (ex: "1234567890")
  gtagId:    "", // ID do Google Analytics 4 (ex: "G-XXXXXXXX")

  // ----- Checkout (edite preços/produtos aqui) -----
  checkout: {
    // 🧪 Enquanto true, TODA compra é cobrada R$ 0,01 (teste em produção).
    //    Coloque false quando terminar de testar (e rebuilde o site).
    modoTeste: false,

    planos: {
      vip:    { nome: "Pacote Casinhas VIP + Bônus", valor: 27.0 },
      basico: { nome: "Pacote Básico — 6 Casinhas", valor: 16.9 },
    },
    // Desconto secreto do pop-up de saída (aplicado com ?promo=secreto)
    promoVip: { nome: "Pacote Casinhas VIP + Bônus", valor: 17.9, de: 29.0 },
    // "Oferta especial para você" — vendas adicionais (order bumps)
    orderBumps: [
      {
        id: "album-copa",
        nome: "Álbum Copa do Mundo 2026",
        desc: "Álbum completo e figurinhas da copa do mundo infantil para imprimir, colar e colecionar.",
        de: 35.0,
        valor: 10.0,
        img: bumpCopa,
        btn: "LEVAR PARA MEU FILHO!",
      },
      {
        id: "livros-biblicos",
        nome: "Livros Bíblicos para Colorir!",
        desc: "Molde prático em PDF com dezenas de páginas para colorir.",
        de: 20.0,
        valor: 4.9,
        img: bumpBiblicos,
        btn: "SIM! QUERO APROVEITAR",
      },
      {
        id: "experimentos",
        nome: "150 Experimentos Científicos Kids",
        desc: "PDF e vídeos com 150 experimentos científicos simples e seguros pra fazer em casa.",
        de: 35.0,
        valor: 10.0,
        img: bumpExperimentos,
        btn: "SIM! QUERO APROVEITAR",
      },
    ],
  },
}
