import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { faq } from '../data'
import { SectionTitle } from './ui'
import { fadeUp, stagger, reveal } from '../anim'

function Item({ item, aberto, onToggle }) {
  return (
    <motion.div
      variants={fadeUp}
      className="bg-white rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.06)] overflow-hidden"
    >
      <button
        type="button"
        onClick={onToggle}
        className="w-full text-left font-semibold text-base flex justify-between items-center gap-3.5 px-5 py-5 cursor-pointer"
      >
        {item.p}
        <motion.span
          animate={{ rotate: aberto ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="text-rosa text-xl shrink-0"
        >
          ⌄
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {aberto && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="text-tinta-suave text-[0.95rem] px-5 pb-5">{item.r}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const [aberto, setAberto] = useState(null)
  return (
    <section className="bg-rosa-clarinho py-16 sm:py-20">
      <div className="max-w-3xl mx-auto px-5">
        <SectionTitle>Perguntas Frequentes</SectionTitle>
        <motion.div variants={stagger} {...reveal} className="flex flex-col gap-3.5 mt-8">
          {faq.map((item, i) => (
            <Item
              key={i}
              item={item}
              aberto={aberto === i}
              onToggle={() => setAberto(aberto === i ? null : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
