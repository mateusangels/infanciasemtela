import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { config } from '../config'
import { usePrecos } from '../usePrecos'

const promo = config.checkout?.promoVip
const linkPromo = `${config.linkVip}${config.linkVip.includes('?') ? '&' : '?'}promo=secreto`
const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export default function ExitIntent() {
  const [aberto, setAberto] = useState(false)
  const navigate = useNavigate()
  const precos = usePrecos()
  const valorPromo = precos.promo ?? promo?.valor ?? 17.9

  useEffect(() => {
    if (sessionStorage.getItem('nx_exit_shown')) return

    let armado = false
    const arm = setTimeout(() => { armado = true }, 3000) // evita disparo logo no carregamento

    const disparar = () => {
      if (!armado || sessionStorage.getItem('nx_exit_shown')) return
      sessionStorage.setItem('nx_exit_shown', '1')
      setAberto(true)
    }

    // Desktop: cursor saindo pela parte de cima (em direção a fechar/voltar)
    const onMouseOut = (e) => {
      if (e.clientY <= 0 && !e.relatedTarget) disparar()
    }
    document.addEventListener('mouseout', onMouseOut)

    // Mobile: intercepta o botão "voltar"
    try { history.pushState(null, '', location.href) } catch { /* ignore */ }
    const onPop = () => {
      if (!sessionStorage.getItem('nx_exit_shown')) {
        try { history.pushState(null, '', location.href) } catch { /* ignore */ }
        disparar()
      }
    }
    window.addEventListener('popstate', onPop)

    return () => {
      clearTimeout(arm)
      document.removeEventListener('mouseout', onMouseOut)
      window.removeEventListener('popstate', onPop)
    }
  }, [])

  // trava o scroll do fundo enquanto o modal está aberto
  useEffect(() => {
    document.body.style.overflow = aberto ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [aberto])

  const aceitar = () => {
    setAberto(false)
    navigate(linkPromo)
  }

  return (
    <AnimatePresence>
      {aberto && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4 py-8 overflow-y-auto"
          onClick={() => setAberto(false)}
        >
          <motion.div
            initial={{ scale: 0.9, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white rounded-[26px] max-w-md w-full p-7 sm:p-8 text-center shadow-2xl border-4 border-rosa"
          >
            <button
              type="button"
              onClick={() => setAberto(false)}
              aria-label="Fechar"
              className="absolute top-3 right-3 w-8 h-8 grid place-items-center rounded-full bg-gray-100 text-tinta-suave hover:bg-gray-200 transition"
            >
              ✕
            </button>

            <div className="text-5xl mb-2">🛑</div>
            <h2 className="text-2xl font-black uppercase text-rosa-forte leading-tight">
              Espere um pouco!
            </h2>
            <p className="text-tinta font-bold mt-2">A alegria dela não pode ficar para depois…</p>

            <p className="text-sm text-tinta-suave leading-relaxed mt-3">
              Eu vi que você estava saindo. Como o meu maior objetivo é{' '}
              <strong className="text-tinta">tirar as crianças do celular</strong>, eu acabei de
              destravar um <strong className="text-rosa-forte">desconto secreto</strong> especial só
              pra você.
            </p>

            <p className="text-sm text-tinta mt-4 font-semibold">
              Leve o <strong>PACOTE COMPLETO VIP</strong> (com todos os bônus) hoje por:
            </p>

            <div className="my-4">
              <span className="block text-lg text-tinta-suave line-through">
                {brl(promo?.de ?? 29)}
              </span>
              <span className="block text-5xl font-black text-rosa-forte leading-none">
                {brl(valorPromo)}
              </span>
            </div>

            <button
              type="button"
              onClick={aceitar}
              className="brilho-cta pulsar w-full rounded-full bg-gradient-to-br from-rosa to-rosa-forte text-white font-extrabold py-4 text-base shadow-[0_12px_30px_rgba(255,26,108,0.45)]"
            >
              👉 QUERO O VIP COM DESCONTO SECRETO
            </button>

            <button
              type="button"
              onClick={() => setAberto(false)}
              className="block w-full mt-4 text-xs text-tinta-suave underline underline-offset-2 hover:text-tinta transition"
            >
              Não, obrigada. Prefiro que minha filha continue no celular.
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
