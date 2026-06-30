import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import ReactBeforeSliderComponent from 'react-before-after-slider-component'
import 'react-before-after-slider-component/dist/build.css'
import { config } from '../config'
import { Badge, SectionTitle, SectionSubtitle, CTA } from './ui'
import { fadeUp, reveal } from '../anim'
import criancaCelular from '../assets/imgs/crianca-celular.png'
import criancaFeliz from '../assets/imgs/crianca-feliz.png'

// firstImage = ANTES (triste, no celular) revelando à esquerda
// secondImage = DEPOIS (mãe e filha felizes) por baixo, à direita
const ANTES = { imageUrl: criancaCelular, alt: 'Antes: criança sozinha presa no celular' }
const DEPOIS = { imageUrl: criancaFeliz, alt: 'Depois: mãe e filha rindo montando a casinha' }

// Oscila a posição do divisor automaticamente (vai e volta suave),
// nunca tocando 0 — o pacote ignora o valor 0 (checagem truthy interna).
const MIN = 16
const MAX = 84
const PERIODO = 5200 // ms para um ciclo completo (ida e volta)

// Seção emocional ANTES x DEPOIS — o coração da página
export default function PainSection() {
  const [pos, setPos] = useState(MIN)
  const pausadoRef = useRef(false)

  useEffect(() => {
    let raf
    let prev = null
    let elapsed = 0 // tempo acumulado só enquanto NÃO pausado
    const tick = (t) => {
      if (prev === null) prev = t
      const dt = t - prev
      prev = t
      if (!pausadoRef.current) {
        elapsed += dt
        const fase = (elapsed % PERIODO) / PERIODO // 0..1
        // onda suavizada (cosseno) entre MIN e MAX — ida e volta contínua
        const eased = (1 - Math.cos(fase * 2 * Math.PI)) / 2 // 0..1..0
        setPos(MIN + (MAX - MIN) * eased)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <section className="bg-gradient-to-b from-creme-claro to-rosa-claro py-14 sm:py-20">
      <div className="max-w-3xl mx-auto px-5">
        <div className="flex justify-center mb-4">
          <Badge>💔 ➜ 💛 A transformação</Badge>
        </div>
        <SectionTitle>O “antes e depois” que toda mãe sonha em ver</SectionTitle>
        <SectionSubtitle>
          A diferença não está só na brincadeira — está no olhar, no sorriso e no tempo de
          qualidade que volta para a sua casa.
        </SectionSubtitle>

        {/* Slider antes/depois — automático (não precisa arrastar) */}
        <motion.div
          variants={fadeUp}
          {...reveal}
          onMouseEnter={() => (pausadoRef.current = true)}
          onMouseLeave={() => (pausadoRef.current = false)}
          onTouchStart={() => (pausadoRef.current = true)}
          onTouchEnd={() => (pausadoRef.current = false)}
          className="relative mt-8 mx-auto max-w-[340px] sm:max-w-sm rounded-[26px] overflow-hidden shadow-[0_18px_46px_rgba(255,77,141,0.28)] ring-1 ring-black/5 select-none"
        >
          <ReactBeforeSliderComponent
            firstImage={ANTES}
            secondImage={DEPOIS}
            currentPercentPosition={pos}
            className="antes-depois-slider"
          />

          {/* Selos fixos por cima */}
          <span className="pointer-events-none absolute top-3 left-3 z-20 bg-tinta/85 text-white text-xs font-extrabold uppercase tracking-wider px-3 py-1.5 rounded-full">
            ❌ Antes
          </span>
          <span className="pointer-events-none absolute top-3 right-3 z-20 bg-gradient-to-br from-verde to-verde-escuro text-white text-xs font-extrabold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-md">
            💛 Depois
          </span>
        </motion.div>

        <p className="text-center text-tinta-suave text-xs sm:text-sm mt-2">
          👆 Passe o dedo (ou o mouse) para parar e comparar você mesma
        </p>

        <motion.p
          variants={fadeUp}
          {...reveal}
          className="text-center text-base sm:text-lg font-bold text-tinta mt-7 mb-5 max-w-2xl mx-auto"
        >
          É isso que você quer de volta, né? O sorriso dela — e o seu sossego. 💛
        </motion.p>

        <div className="text-center">
          <CTA href={config.linkVip} variant="rosa" pulse className="text-base sm:text-lg">
            👉 Quero esse “depois” para a minha filha
          </CTA>
        </div>
      </div>
    </section>
  )
}
