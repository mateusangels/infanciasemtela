import { motion } from 'framer-motion'
import { config } from '../config'
import { CTA } from './ui'
import fundo from '../assets/fundo.png'
import videoFundo from '../assets/videofundo.mp4'

export default function Hero() {
  return (
    <header className="relative overflow-hidden">
      {/* ===== Fundo ilustrado (imgs/fundo.png) =====
          Cor creme de base garante que as bordas combinem em qualquer tela. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[#FBF1CD] bg-no-repeat bg-cover bg-center"
        style={{ backgroundImage: `url(${fundo})` }}
      />
      {/* Véu creme suave no topo: garante leitura do título sem esconder a arte */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-[#FBF1CD]/85 via-[#FBF1CD]/35 to-transparent"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-5 pt-6 pb-12 sm:pt-10 sm:pb-16">
        {/* Kicker */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center text-rosa font-bold uppercase tracking-[0.22em] text-[0.65rem] sm:text-sm mb-2"
        >
          Super Kit Premium • Casinhas de Papel
        </motion.p>

        {/* Título principal — compacto para o vídeo aparecer logo */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-[1.35rem] leading-[1.12] sm:text-[2.6rem] sm:leading-[1.1] font-extrabold uppercase text-center text-tinta max-w-3xl mx-auto drop-shadow-[0_1px_1px_rgba(255,255,255,0.7)]"
        >
          A maneira mais <span className="text-rosa">inteligente</span> de substituir o celular{' '}
          <span className="text-vermelho">sem causar choro.</span>
        </motion.h1>

        {/* ===== Vídeo (imgs/videofundo.mp4) — logo no topo, altura limitada =====
            Sem controles e sem interação: não dá para pausar nem abrir menu. */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 sm:mt-7 flex justify-center"
        >
          <div className="rounded-[24px] overflow-hidden shadow-[0_20px_60px_rgba(255,26,108,0.28)] ring-4 ring-white/70 max-h-[62vh]">
            <video
              src={videoFundo}
              autoPlay
              muted
              loop
              playsInline
              disablePictureInPicture
              className="block max-h-[62vh] w-auto max-w-full bg-black pointer-events-none select-none"
            />
          </div>
        </motion.div>

        {/* CTA principal logo abaixo do vídeo */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.35 }}
          className="text-center mt-7"
        >
          <CTA href={config.linkVip} variant="rosa" pulse className="text-base sm:text-lg">
            👉 Quero tirar minha filha do celular
          </CTA>
        </motion.div>

        {/* Subtítulo em card — agora abaixo do vídeo/CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
          className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.10)] p-5 sm:p-6 max-w-2xl mx-auto mt-6 text-center text-tinta-suave text-sm sm:text-base"
        >
          <strong className="text-tinta">
            Super Kit Premium com 10 Casinhas de Boneca Interativas em Papel.
          </strong>{' '}
          Transforme simples folhas sulfite em horas de desenvolvimento, foco e pura imaginação
          para a sua filha.
        </motion.div>
      </div>
    </header>
  )
}
