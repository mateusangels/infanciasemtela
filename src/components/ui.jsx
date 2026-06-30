import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { fadeUp, reveal } from '../anim'

const MotionLink = motion.create(Link)

// -------- Botão CTA animado --------
export function CTA({ href, children, variant = 'rosa', pulse = false, className = '' }) {
  const base =
    'inline-block text-center font-bold rounded-full px-8 py-4 text-base sm:text-lg leading-snug cursor-pointer select-none'
  const variants = {
    rosa: 'text-white bg-gradient-to-br from-rosa to-rosa-forte shadow-[0_12px_30px_rgba(255,26,108,0.35)]',
    verde: 'text-white bg-gradient-to-br from-verde to-verde-escuro shadow-[0_12px_30px_rgba(45,199,140,0.35)]',
    outline: 'text-tinta-suave bg-white border-2 border-gray-300 hover:border-tinta-suave',
  }
  // botões coloridos (de compra) ganham o brilho que varre
  const brilho = variant !== 'outline' ? 'brilho-cta' : ''
  const cls = `${base} ${variants[variant]} ${brilho} ${pulse ? 'pulsar' : ''} ${className}`
  const anim = { whileHover: { scale: 1.04, y: -3 }, whileTap: { scale: 0.98 } }

  // Link interno (rotas do site, ex: /checkout) -> navega na mesma aba
  const interno = typeof href === 'string' && href.startsWith('/')
  if (interno) {
    return (
      <MotionLink to={href} {...anim} className={cls}>
        {children}
      </MotionLink>
    )
  }
  // Link externo (WhatsApp, etc.) -> nova aba
  return (
    <motion.a href={href} target="_blank" rel="noopener noreferrer" {...anim} className={cls}>
      {children}
    </motion.a>
  )
}

// -------- Badge (selo) --------
export function Badge({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-bold text-xs uppercase tracking-wide px-4 py-2 rounded-full text-white bg-gradient-to-br from-verde to-verde-escuro shadow-[0_6px_16px_rgba(45,199,140,0.25)] ${className}`}
    >
      {children}
    </span>
  )
}

// -------- Título de seção (com reveal) --------
export function SectionTitle({ children, className = '' }) {
  return (
    <motion.h2
      variants={fadeUp}
      {...reveal}
      className={`text-2xl sm:text-4xl font-extrabold uppercase text-center leading-tight mb-3 ${className}`}
    >
      {children}
    </motion.h2>
  )
}

// -------- Subtítulo de seção --------
export function SectionSubtitle({ children }) {
  return (
    <motion.p
      variants={fadeUp}
      {...reveal}
      className="text-center text-tinta-suave text-base sm:text-lg max-w-2xl mx-auto mb-10"
    >
      {children}
    </motion.p>
  )
}
