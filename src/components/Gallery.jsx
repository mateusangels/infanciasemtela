import { useState } from 'react'
import { motion } from 'framer-motion'
import { galeria } from '../data'
import { SectionTitle, SectionSubtitle } from './ui'

export default function Gallery() {
  const [paused, setPaused] = useState(false)
  // duplica a lista p/ o loop do marquee ser contínuo (-50%)
  const loop = [...galeria, ...galeria]

  return (
    <section
      className="py-16 sm:py-20 overflow-hidden"
      style={{
        backgroundColor: '#FFFBEC',
        backgroundImage: 'radial-gradient(#efe3bf 1.3px, transparent 1.3px)',
        backgroundSize: '22px 22px',
      }}
    >
      <div className="max-w-6xl mx-auto px-5">
        <SectionTitle className="text-rosa-forte">
          Veja o mundo mágico que você vai entregar nas mãos dela hoje:
        </SectionTitle>
        <SectionSubtitle>
          Casinhas ultra-detalhadas, coloridas e 100% interativas. Com móveis, bonecas e roupas em
          formato de bolsinhos e recortes para criar histórias infinitas.
        </SectionSubtitle>
      </div>

      {/* Carrossel automático (rodando sozinho) — as legendas já vêm nas imagens */}
      <div
        className="relative mt-10"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
      >
        {/* fades nas bordas */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 z-10 bg-gradient-to-r from-[#FFFBEC] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 z-10 bg-gradient-to-l from-[#FFFBEC] to-transparent" />

        <div
          className="marquee-track flex gap-5 w-max px-3"
          style={{ animationPlayState: paused ? 'paused' : 'running' }}
        >
          {loop.map((g, i) => (
            <motion.figure
              key={i}
              whileHover={{ y: -6, scale: 1.02 }}
              className="shrink-0 w-[62%] max-w-[260px] sm:w-[280px] rounded-[26px] overflow-hidden bg-white shadow-[0_14px_36px_rgba(0,0,0,0.12)] ring-1 ring-black/5"
            >
              <img
                src={g.img}
                alt={g.label}
                loading="lazy"
                className="w-full h-[400px] sm:h-[440px] object-cover"
              />
            </motion.figure>
          ))}
        </div>
      </div>

      <p className="text-center text-tinta-suave text-xs sm:text-sm mt-4">
        ✨ Passe o mouse (ou o dedo) para pausar e olhar de pertinho
      </p>
    </section>
  )
}
