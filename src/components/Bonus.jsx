import { motion } from 'framer-motion'
import { bonus } from '../data'
import { SectionTitle, SectionSubtitle } from './ui'
import { fadeUp, reveal } from '../anim'

export default function Bonus() {
  return (
    <section className="bg-gradient-to-b from-rosa-clarinho to-rosa-claro py-16 sm:py-20 overflow-hidden">
      <div className="max-w-5xl mx-auto px-5">
        <SectionTitle>E ainda tem mais 🎁</SectionTitle>
        <SectionSubtitle>Comprando hoje você leva estes presentes (de graça):</SectionSubtitle>

        <div className="flex flex-col gap-16 sm:gap-20 mt-12">
          {bonus.map((b, i) => {
            const inverso = i % 2 === 1
            return (
              <motion.div
                key={i}
                variants={fadeUp}
                {...reveal}
                className={`flex flex-col ${
                  inverso ? 'md:flex-row-reverse' : 'md:flex-row'
                } items-center gap-6 sm:gap-10`}
              >
                {/* ===== PRODUTO em destaque (sem card) ===== */}
                <div className="relative shrink-0 w-full md:w-1/2 flex justify-center">
                  {/* brilho suave atrás do produto */}
                  <div
                    className="absolute inset-0 m-auto w-3/4 h-3/4 rounded-full blur-3xl opacity-60"
                    style={{ background: 'radial-gradient(circle, #ffd9e8 0%, transparent 70%)' }}
                    aria-hidden
                  />
                  <motion.img
                    src={b.img}
                    alt={b.titulo}
                    loading="lazy"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                    whileHover={{ scale: 1.05, rotate: inverso ? -2 : 2 }}
                    className="relative h-64 sm:h-80 md:h-[22rem] w-auto object-contain drop-shadow-[0_22px_30px_rgba(180,50,110,0.35)]"
                  />

                  {/* Selo GRÁTIS bem destacado, ao lado do produto */}
                  <motion.div
                    initial={{ scale: 0, rotate: -12 }}
                    whileInView={{ scale: 1, rotate: -8 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 260, delay: 0.25 }}
                    className="absolute top-2 right-2 sm:right-6 z-10 flex flex-col items-center justify-center w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-verde to-verde-escuro text-white shadow-[0_10px_26px_rgba(45,199,140,0.5)] ring-4 ring-white"
                  >
                    <span className="text-3xl sm:text-4xl leading-none">🎁</span>
                    <span className="text-lg sm:text-xl font-black uppercase tracking-wide leading-none mt-1">
                      Grátis
                    </span>
                  </motion.div>
                </div>

                {/* ===== Descrição ===== */}
                <div className="w-full md:w-1/2 text-center md:text-left">
                  <span className="inline-block bg-rosa text-white text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3 shadow-sm">
                    Bônus {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-rosa-forte mb-3 flex items-center justify-center md:justify-start gap-2.5">
                    <span className="text-3xl">{b.icone}</span>
                    {b.titulo.replace(/^#Bônus \d+:\s*/, '')}
                  </h3>
                  <p className="text-tinta-suave text-base sm:text-lg leading-relaxed mb-4 max-w-md mx-auto md:mx-0">
                    {b.texto}
                  </p>
                  <p className="text-base sm:text-lg">
                    <s className="text-tinta-suave">Valor: {b.de}</s>{' '}
                    <span className="font-extrabold text-verde-escuro">→ hoje é seu de GRAÇA 🎁</span>
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
