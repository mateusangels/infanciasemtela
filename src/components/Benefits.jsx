import { motion } from 'framer-motion'
import { beneficios } from '../data'
import { SectionTitle } from './ui'
import { fadeUp, stagger, reveal } from '../anim'
import fundo from '../assets/fundo3.png'

// estilos por cor (classes estáticas p/ o Tailwind enxergar)
const cores = {
  rosa: { card: 'from-rosa-claro to-rosa-clarinho', chip: 'bg-rosa', titulo: 'text-rosa-forte' },
  azul: { card: 'from-azul-bebe/45 to-azul-bebe/10', chip: 'bg-azul-bebe', titulo: 'text-[#3a6ea5]' },
  verde: { card: 'from-menta to-verde/10', chip: 'bg-verde', titulo: 'text-verde-escuro' },
  amarelo: { card: 'from-amarelo/40 to-amarelo/10', chip: 'bg-amarelo', titulo: 'text-[#b8860b]' },
}

export default function Benefits() {
  return (
    <section
      className="py-16 sm:py-20"
      style={{
        backgroundImage: `linear-gradient(rgba(255,251,236,0.86), rgba(255,251,236,0.9)), url(${fundo})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="max-w-4xl mx-auto px-5">
        <SectionTitle>A ferramenta perfeita pra você que quer:</SectionTitle>

        <motion.div
          variants={stagger}
          {...reveal}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mt-8"
        >
          {beneficios.map((b, i) => {
            const c = cores[b.cor] || cores.rosa
            return (
              <motion.article
                key={i}
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -5 }}
                className={`flex items-center gap-4 bg-gradient-to-br ${c.card} rounded-[22px] p-5 shadow-[0_8px_24px_rgba(0,0,0,0.07)]`}
              >
                <motion.div
                  whileHover={{ rotate: [0, -12, 12, 0] }}
                  transition={{ duration: 0.5 }}
                  className={`shrink-0 w-16 h-16 rounded-2xl ${c.chip} grid place-items-center text-3xl shadow-md ring-4 ring-white/60`}
                >
                  {b.icone}
                </motion.div>
                <div>
                  <h3 className={`text-lg font-extrabold leading-tight mb-1 ${c.titulo}`}>
                    {b.titulo}
                  </h3>
                  <p className="text-tinta-suave text-[0.95rem] leading-snug">{b.texto}</p>
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
