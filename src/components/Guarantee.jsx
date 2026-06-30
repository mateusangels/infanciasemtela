import { motion } from 'framer-motion'
import { fadeUp, reveal } from '../anim'
import garantia from '../assets/imgs/garantia.png'

export default function Guarantee() {
  return (
    <section className="bg-creme-claro py-14 sm:py-20">
      <div className="max-w-3xl mx-auto px-5">
        <motion.img
          variants={fadeUp}
          {...reveal}
          src={garantia}
          loading="lazy"
          alt="Garantia de 7 dias — Mundo Divertido, compra 100% segura. Se em até 7 dias você não gostar, devolvemos 100% do seu dinheiro pelo WhatsApp. Risco zero."
          className="w-full rounded-[28px] shadow-[0_18px_46px_rgba(255,77,141,0.16)]"
        />
      </div>
    </section>
  )
}
