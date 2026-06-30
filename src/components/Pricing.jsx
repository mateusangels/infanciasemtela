import { motion } from 'framer-motion'
import { config } from '../config'
import { SectionTitle, CTA } from './ui'
import { fadeUp, reveal } from '../anim'
import { usePrecos } from '../usePrecos'
import fundo from '../assets/fundo2.png'

const fmtPreco = (v) => (v % 1 === 0 ? `R$ ${v}` : v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }))

const vipItens = [
  { t: 'Kit das 10 Casinhas Premium', v: 'R$ 49' },
  { t: 'Bônus 1: Boneca de Papel Sereia', v: 'R$ 19' },
  { t: 'Bônus 2: Kit Professora', v: 'R$ 19' },
  { t: 'Bônus 3: Kit Maquiagem e Guarda-Roupa', v: 'R$ 15' },
  { t: 'Bônus 4: Vídeo-Aulas Passo a Passo', v: 'R$ 29' },
  { t: 'Garantia de 7 dias', v: 'Grátis' },
]

export default function Pricing() {
  const precos = usePrecos()
  const vip = precos.vip ?? 27
  const basico = precos.basico ?? 16.9
  const valeria = 131 // soma do valor dos itens (referência de ancoragem)
  const economiza = Math.max(0, Math.round(valeria - vip))
  return (
    <section
      id="planos"
      className="py-16 sm:py-20"
      style={{
        backgroundImage: `linear-gradient(rgba(255,251,236,0.9), rgba(255,251,236,0.93)), url(${fundo})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="max-w-4xl mx-auto px-5">
        <SectionTitle>Escolha o pacote da sua filha ⬇️</SectionTitle>
        <p className="text-center text-tinta-suave mt-2 mb-9 text-sm sm:text-base">
          🔥 Oferta de lançamento — o preço sobe assim que essa turma fechar.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr] gap-6 items-center">
          {/* ===== CARD BÁSICO (proposital de menor destaque) ===== */}
          <motion.article
            variants={fadeUp}
            {...reveal}
            className="relative bg-white/70 backdrop-blur-sm rounded-3xl border border-gray-200 p-7 flex flex-col md:scale-95"
          >
            <h3 className="text-lg font-extrabold uppercase text-center text-tinta-suave mb-1">
              Pacote Básico
            </h3>
            <p className="text-center text-tinta-suave text-sm mb-5">Só o kit, sem os extras.</p>
            <ul className="flex flex-col gap-2.5 mb-6 text-sm">
              <li className="flex items-center gap-2.5 text-tinta-suave">
                <span className="text-verde-escuro">✓</span> Kit de 6 Casinhas em PDF
              </li>
              <li className="flex items-center gap-2.5 text-gray-400 line-through decoration-gray-300">
                <span>✗</span> Sem os 4 Bônus
              </li>
              <li className="flex items-center gap-2.5 text-gray-400 line-through decoration-gray-300">
                <span>✗</span> Sem a Vídeo-Aula
              </li>
            </ul>
            <div className="text-center mt-auto mb-5">
              <span className="block text-xs text-tinta-suave">Por apenas</span>
              <span className="block text-3xl font-extrabold text-tinta-suave leading-none">
                {fmtPreco(basico)}
              </span>
            </div>
            <CTA href={config.linkBasico} variant="outline" className="w-full !py-3 text-sm">
              Quero só o básico
            </CTA>
          </motion.article>

          {/* ===== CARD VIP (estrela) ===== */}
          <motion.article
            variants={fadeUp}
            custom={1}
            {...reveal}
            whileHover={{ y: -6 }}
            className="relative bg-white rounded-[28px] border-[3px] border-rosa p-7 sm:p-9 pt-11 flex flex-col shadow-[0_24px_60px_rgba(255,26,108,0.28)]"
          >
            {/* faixa MAIS VENDIDO */}
            <motion.span
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 300, delay: 0.2 }}
              className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-br from-rosa to-rosa-forte text-white text-[0.78rem] font-extrabold px-6 py-1.5 rounded-full uppercase tracking-widest whitespace-nowrap shadow-[0_8px_18px_rgba(255,26,108,0.4)]"
            >
              ⭐ Mais escolhido
            </motion.span>

            <h3 className="text-2xl font-black uppercase text-center text-rosa-forte mb-1">
              Pacote Completo VIP
            </h3>
            <p className="text-center text-tinta-suave text-sm mb-6">
              Tudo que ela precisa pra brincar por meses 💛
            </p>

            <ul className="flex flex-col gap-2.5 mb-6">
              {vipItens.map((item) => (
                <li
                  key={item.t}
                  className="flex items-center gap-2.5 text-sm sm:text-[0.95rem] border-b border-dashed border-rosa-claro pb-2.5 last:border-0"
                >
                  <span className="grid place-items-center w-5 h-5 rounded-full bg-verde text-white text-xs shrink-0">
                    ✓
                  </span>
                  <span className="flex-1 font-medium">{item.t}</span>
                  <span
                    className={`text-xs font-bold ${
                      item.v === 'Grátis' ? 'text-verde-escuro' : 'text-tinta-suave line-through'
                    }`}
                  >
                    {item.v}
                  </span>
                </li>
              ))}
            </ul>

            {/* âncora de valor */}
            <div className="bg-rosa-clarinho rounded-2xl p-5 text-center mb-5">
              <span className="block text-sm text-tinta-suave">
                Tudo isso valeria <s className="font-semibold">R$ 131</s>. Hoje você leva por:
              </span>
              <span className="block text-5xl sm:text-6xl font-black text-rosa-forte leading-none my-1">
                {fmtPreco(vip)}
              </span>
              <span className="inline-block bg-verde text-white text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wide">
                Você economiza R$ {economiza} hoje
              </span>
              <span className="block mt-2 text-tinta-suave text-xs">
                💡 dá menos de R$ 3 por casinha — mais barato que um docinho
              </span>
            </div>

            <CTA href={config.linkVip} variant="rosa" pulse className="w-full text-base sm:text-lg">
              👉 Quero o pacote completo + bônus
            </CTA>

            <p className="text-center text-tinta-suave text-[0.72rem] sm:text-xs mt-3 leading-relaxed">
              🔒 Pagamento seguro · 📩 Acesso imediato no e-mail · 💛 7 dias de garantia
            </p>
          </motion.article>
        </div>
      </div>
    </section>
  )
}
