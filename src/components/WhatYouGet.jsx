import { motion } from 'framer-motion'
import { incluso, imgKit } from '../data'
import { SectionTitle, SectionSubtitle } from './ui'
import { fadeUp, stagger, reveal } from '../anim'
import fundo from '../assets/fundo4.png'

export default function WhatYouGet() {
  return (
    <section
      className="py-16 sm:py-20"
      style={{
        backgroundImage: `linear-gradient(rgba(255,251,236,0.88), rgba(255,251,236,0.92)), url(${fundo})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="max-w-3xl mx-auto px-5">
        <SectionTitle>Você recebe tudo isso no kit principal 😍</SectionTitle>
        <SectionSubtitle>
          Receba hoje a maior e mais completa coleção de moldes para montagem imediata.
        </SectionSubtitle>

        <motion.div variants={stagger} {...reveal} className="flex flex-col gap-3.5 mb-9">
          {incluso.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              custom={i}
              whileHover={{ x: 6 }}
              className="bg-white rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.06)] px-5 py-4 flex items-center gap-3.5 font-semibold"
            >
              <span className="text-verde-escuro text-xl shrink-0">✅</span>
              {item}
            </motion.div>
          ))}
        </motion.div>

        <motion.img
          variants={fadeUp}
          {...reveal}
          src={imgKit}
          loading="lazy"
          alt="Visão geral de tudo que está incluído no kit"
          className="rounded-3xl shadow-[0_8px_24px_rgba(0,0,0,0.10)] mx-auto w-full"
        />
      </div>
    </section>
  )
}
