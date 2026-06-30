import { useState } from 'react'
import { motion } from 'framer-motion'
import { config } from '../config'
import { Badge, SectionTitle, SectionSubtitle, CTA } from './ui'
import dep1 from '../assets/depoimentos/1.png'
import dep2 from '../assets/depoimentos/2.png'
import dep3 from '../assets/depoimentos/3.png'
import dep4 from '../assets/depoimentos/4.png'
import dep5 from '../assets/depoimentos/5.png'
import dep6 from '../assets/depoimentos/6.png'
import dep7 from '../assets/depoimentos/7.png'
import dep8 from '../assets/depoimentos/8.png'
import dep9 from '../assets/depoimentos/9.png'

// Prints reais de conversa no WhatsApp (depoimentos/1..9.png)
const prints = [dep1, dep2, dep3, dep4, dep5, dep6, dep7, dep8, dep9]
// Duplicamos a lista para o loop infinito ficar perfeitamente contínuo
const loop = [...prints, ...prints]

export default function Testimonials() {
  // Pausa suave ao passar o dedo/mouse para o usuário conseguir ler
  const [paused, setPaused] = useState(false)

  return (
    <section className="bg-rosa-clarinho py-16 sm:py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex justify-center mb-5">
          <Badge>💬 Depoimentos reais de mães</Badge>
        </div>
        <SectionTitle>O fim das brigas pelo celular 📵✨</SectionTitle>
        <SectionSubtitle>
          Não acredite apenas na gente. Veja o que as mamães estão mandando no nosso WhatsApp de
          suporte logo após imprimirem o material:
        </SectionSubtitle>
      </div>

      {/* ===== Carrossel AUTOMÁTICO infinito (marquee) ===== */}
      <div
        className="relative mt-4"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
      >
        <div
          className="marquee-track flex gap-5 w-max"
          style={{ animationPlayState: paused ? 'paused' : 'running' }}
        >
          {loop.map((src, i) => (
            <motion.figure
              key={i}
              whileHover={{ y: -6, scale: 1.02 }}
              className="shrink-0 w-[68%] max-w-[260px] sm:w-[250px] rounded-[22px] overflow-hidden bg-white shadow-[0_12px_34px_rgba(0,0,0,0.14)] ring-1 ring-black/5"
            >
              <img
                src={src}
                alt={`Depoimento real de mãe no WhatsApp ${(i % prints.length) + 1}`}
                loading="lazy"
                className="w-full h-auto block"
              />
            </motion.figure>
          ))}
        </div>

        {/* Degradês nas bordas para o efeito de "entrar e sair" da tela */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-rosa-clarinho to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-rosa-clarinho to-transparent" />
      </div>

      <p className="text-center text-tinta-suave text-xs sm:text-sm mt-4 mb-9 px-5">
        ↔️ As conversas passam sozinhas — toque para pausar e ler com calma
      </p>

      <div className="text-center px-5">
        <CTA href={config.linkVip} variant="verde" className="text-base sm:text-lg">
          📱 Quero ver minha filha assim também ⬇️
        </CTA>
      </div>
    </section>
  )
}
