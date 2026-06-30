// ============================================================
//  CONTEÚDO DO SITE (textos, depoimentos, bônus, FAQ, etc.)
//  As imagens reais ficam em src/assets/imgs/ (importadas abaixo).
// ============================================================

// ---- Imagens reais do produto (Vite faz o bundle/hash) ----
import galeriaTrailer from './assets/imgs/galeria-trailer.png'
import galeriaFacil from './assets/imgs/galeria-facil.png'
import galeriaCharme from './assets/imgs/galeria-charme.png'
import galeriaArrume from './assets/imgs/galeria-arrume.png'
import galeriaAntesDepois from './assets/imgs/galeria-antes-depois.png'
import lifestyleMesa from './assets/imgs/lifestyle-mesa.png'
import lifestyleRecorte from './assets/imgs/lifestyle-recorte.png'
import kitCompleto from './assets/imgs/kit-completo.png'
import bonusSereia from './assets/imgs/bonus-sereia.png'
import bonusProfessora from './assets/imgs/bonus-professora.png'
import bonusMaquiagem from './assets/imgs/bonus-maquiagem.png'
import bonusAulas from './assets/imgs/bonus-aulas.png'

// Placeholder helper (caso precise de uma imagem temporária)
const ph = (w, h, bg, txt) =>
  `https://placehold.co/${w}x${h}/${bg}/ffffff?text=${encodeURIComponent(txt)}`

export const depoimentos = [
  {
    nome: 'Juliana Costa',
    status: 'online',
    avatar: ph(80, 80, 'FF4D8D', 'JC'),
    // TROQUE: public/images/avatar-1.jpg
    pergunta: 'Oi Juliana! Sua filha gostou do material? 😊',
    hora1: '14:22',
    resposta:
      'Oii, tudo bem Pedro? Minha filhas gostaram muitoooo, elas não querem nem saber do celular mais kkk. Graças a Deus, elas passam o dia todo brincando com as bonequinhas e as casinhas ❤️',
    hora2: '14:25',
    foto: ph(400, 200, 'FFC93C', 'Crianca brincando'),
    // TROQUE: public/images/depoimento-1.jpg
  },
  {
    nome: 'Julia Matarazzo',
    status: 'digitando…',
    avatar: ph(80, 80, '2DC78C', 'JM'),
    pergunta: 'Que bom te ver por aqui! Como foi a montagem? 🏠',
    hora1: '09:10',
    resposta:
      'Pedro, vocês estão de parabéns viu, tudo muito bem feito os vídeos ques vocês mandam ensinando a montar tiram todas as dúvidas, minha filha deixou o computador de lado, tudo isso graças a esse kit maravilhoso que vocês criaram',
    hora2: '09:14',
    foto: ph(400, 200, '6EC6FF', 'Crianca brincando'),
  },
  {
    nome: 'Silvia Santos',
    status: 'online',
    avatar: ph(80, 80, 'FF5733', 'SS'),
    pergunta: 'Oi Silvia! Conta pra gente, deu certo aí? 🥰',
    hora1: '17:48',
    resposta:
      'Oeee Pedro, minhas filhas estão a horas brincando, no início achei que não ia dar certo, mas os vídeos que vocês mandam ensinam certinho a montar, muitoooo obrigado por fazer um material tão lindo e intuitivo',
    hora2: '17:52',
    foto: ph(400, 200, 'FF4D8D', 'Crianca brincando'),
  },
  {
    nome: 'Mariana',
    status: 'online',
    avatar: ph(80, 80, 'FFC93C', 'MA'),
    pergunta: 'Oi Mariana, conseguiu montar a primeira casinha? 😄',
    hora1: '11:03',
    resposta:
      'Oi, nossa amei demais. Minha filha já montou, foi muito fácil. Ela está apaixonada nas bonequinhas, finalmente encontrei algo que tire ela do celular.',
    hora2: '11:09',
    foto: ph(400, 200, '2DC78C', 'Crianca brincando'),
  },
]

export const galeria = [
  { label: '🚐 Casinha Trailer completa', img: galeriaTrailer },
  { label: '✂️ Muito fácil de montar', img: galeriaFacil },
  { label: '🎀 Casinha colorida charme', img: galeriaCharme },
  { label: '👗 Kit Arrume-se Comigo', img: galeriaArrume },
  { label: '✨ Do papel ao quarto montado', img: galeriaAntesDepois },
  { label: '✂️ Recortando seguindo a vídeo-aula', img: lifestyleRecorte },
  { label: '🥰 Horas de diversão real', img: lifestyleMesa },
]

export const beneficios = [
  {
    icone: '📱',
    cor: 'rosa',
    titulo: 'Adeus telas, sem briga',
    texto: 'Ela larga o celular e nem percebe — porque está brincando de verdade.',
  },
  {
    icone: '✂️',
    cor: 'azul',
    titulo: 'Desenvolve a mãozinha',
    texto: 'Recortar, dobrar e colar treina a coordenação e prepara pra escrita.',
  },
  {
    icone: '💰',
    cor: 'verde',
    titulo: 'Paga uma vez, usa pra sempre',
    texto: 'Rasgou? Imprime de novo por centavos. O PDF é eterno.',
  },
  {
    icone: '💛',
    cor: 'amarelo',
    titulo: 'Memórias de "fui eu que fiz!"',
    texto: 'O orgulho dela — e seu cafézinho quente em paz.',
  },
]

export const incluso = [
  '10 Modelos Inéditos de Casinhas Realistas',
  'Bonecas Exclusivas e Interativas',
  'Dezenas de Acessórios, Móveis e Roupinhas',
  'Arquivos PDF de Alta Resolução',
  'Licença de impressão ilimitada (pessoal)',
]

export const bonus = [
  {
    icone: '🧜',
    img: bonusSereia,
    titulo: '#Bônus 01: Boneca de Papel Sereia',
    de: 'R$ 19,90',
    texto: 'Um cenário encantado e roupinhas da sereia para decorar, criar e personalizar.',
  },
  {
    icone: '👩‍🏫',
    img: bonusProfessora,
    titulo: '#Bônus 02: Kit Professora',
    de: 'R$ 19,90',
    texto: 'Incentive grandes sonhos com a boneca professora, lousa e acessórios da escolinha.',
  },
  {
    icone: '💄',
    img: bonusMaquiagem,
    titulo: '#Bônus 03: Kit Maquiagem e Guarda-Roupa',
    de: 'R$ 14,90',
    texto: 'Dezenas de vestidos, bolsas, sapatos e itens de camarim para as bonecas base.',
  },
  {
    icone: '🎬',
    img: bonusAulas,
    titulo: '#Bônus 04: Vídeo-Aulas Passo a Passo',
    de: 'R$ 29,90',
    texto:
      'Aulas em vídeo mostrando como montar cada casinha e como plastificar para durar meses intacta.',
  },
]

export const faq = [
  {
    p: 'Minha filha consegue montar sozinha?',
    r: 'O recorte e a montagem das peças menores exigem a supervisão de um adulto (é um ótimo momento em família!), mas após montado, ela brincará de forma 100% independente.',
  },
  {
    p: 'Qual papel eu preciso?',
    r: 'Folha sulfite comum (A4) já serve! Na nossa vídeo-aula bônus, ensinamos o truque de usar fita adesiva para deixar qualquer papel super resistente.',
  },
  {
    p: 'Posso imprimir mais de uma vez?',
    r: 'Sim! O arquivo é seu para sempre. Se a criança rasgar ou perder uma pecinha, basta imprimir aquela página novamente.',
  },
  {
    p: 'É seguro comprar?',
    r: 'Totalmente. Seu pagamento é processado em ambiente criptografado e o PDF é enviado automaticamente para o seu e-mail em segundos.',
  },
]

// Imagens grandes
export const imgKit = kitCompleto
