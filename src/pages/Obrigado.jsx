import { motion } from 'framer-motion'
import { useSearchParams } from 'react-router-dom'
import { config } from '../config'

const todasPastas = config.entrega?.pastas || []
const porPlano = config.entrega?.porPlano || {}
const bumpPastas = config.entrega?.bumpPastas || {}
const TODOS_BUMPS = ['album-copa', 'livros-biblicos', 'experimentos']
const whats = config.entrega?.whatsapp || '5561998221210'

// devolve as pastas que o cliente tem direito (plano + bumps marcados)
function pastasEntregues(plano, bumps) {
  const byId = (id) => todasPastas.find((p) => p.id === id)

  // levou tudo (VIP + os 3 bumps) → só o pacotão que junta tudo
  const levouTudo = plano === 'vip' && TODOS_BUMPS.every((b) => bumps.includes(b))
  if (levouTudo) return [byId('tudo')].filter(Boolean)

  const ids = [...(porPlano[plano] || porPlano.vip || [])]
  bumps.forEach((b) => {
    if (bumpPastas[b]) ids.push(bumpPastas[b])
  })
  return [...new Set(ids)].map(byId).filter(Boolean)
}
const msgWhats = encodeURIComponent(
  'Olá! Acabei de comprar o Kit Casinhas de Papel 💛 Quero receber meu material. (segue o comprovante)',
)

export default function Obrigado() {
  const ano = new Date().getFullYear()
  const [params] = useSearchParams()
  const plano = params.get('plano') === 'basico' ? 'basico' : 'vip'
  const bumps = (params.get('bumps') || '').split(',').filter(Boolean)
  const pastas = pastasEntregues(plano, bumps)
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-white to-rosa-claro px-4 py-10">
      {/* Blobs */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed -top-28 -left-24 w-72 h-72 rounded-full bg-verde blur-[70px] opacity-40"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed -bottom-28 -right-24 w-80 h-80 rounded-full bg-rosa blur-[70px] opacity-40"
        animate={{ scale: [1, 1.12, 1] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <motion.main
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 bg-white rounded-[24px] shadow-[0_18px_50px_rgba(0,0,0,0.12)] max-w-xl w-full mx-auto p-7 sm:p-10"
      >
        {/* Cabeçalho */}
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, delay: 0.2 }}
            className="text-6xl mb-2.5"
          >
            🎉
          </motion.div>
          <h1 className="text-2xl sm:text-3xl font-black uppercase leading-tight text-tinta">
            Compra aprovada!
          </h1>
          <p className="text-tinta-suave text-lg mt-2">O seu pagamento foi confirmado.</p>
        </div>

        {/* Aviso de e-mail */}
        <div className="bg-verde/10 border border-verde/30 rounded-2xl p-5 my-6 text-left">
          <p className="font-extrabold text-verde-escuro flex items-center gap-2 mb-1.5">
            📧 Material enviado por e-mail!
          </p>
          <p className="text-sm text-tinta-suave leading-relaxed">
            Além do acesso aqui embaixo, enviamos os links para o seu e-mail cadastrado.
            Verifique a <strong>caixa de entrada</strong> e também a pasta de <strong>SPAM</strong>.
          </p>
        </div>

        <p className="text-center text-tinta font-semibold mb-6">
          Parabéns, mamãe! 💛 Todo o material do seu <strong className="text-rosa-forte">Super Kit
          Casinhas de Papel</strong> já está liberado.
        </p>

        {/* WhatsApp */}
        <p className="text-center text-sm text-tinta-suave mb-2">
          Prefere receber pelo WhatsApp? É só chamar a gente:
        </p>
        <a
          href={`https://wa.me/${whats}?text=${msgWhats}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full rounded-full bg-[#25D366] text-white font-extrabold py-4 text-base shadow-[0_10px_26px_rgba(37,211,102,0.45)] hover:scale-[1.02] active:scale-95 transition"
        >
          <svg viewBox="0 0 32 32" className="w-6 h-6 fill-white" aria-hidden>
            <path d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.1 1.6 5.9L4 29l8.3-1.6c1.7.9 3.6 1.4 5.7 1.4 6.6 0 12-5.4 12-12S22.6 3 16 3zm0 21.8c-1.8 0-3.5-.5-5-1.3l-.4-.2-4.9 1 1-4.8-.2-.4c-.9-1.5-1.4-3.3-1.4-5.1 0-5.4 4.5-9.8 9.9-9.8 5.4 0 9.8 4.4 9.8 9.9 0 5.4-4.4 9.8-9.8 9.8zm5.4-7.3c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3z" />
          </svg>
          RECEBER KIT PELO WHATSAPP
        </a>

        {/* divisor "ou" */}
        <div className="flex items-center gap-3 my-7">
          <span className="flex-1 h-px bg-gray-200" />
          <span className="text-xs font-bold text-tinta-suave uppercase">ou acesse agora</span>
          <span className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Pastas do Google Drive */}
        <h2 className="text-center font-black text-rosa-forte text-lg mb-1">
          📂 Acessar meu material agora
        </h2>
        <p className="text-center text-xs text-tinta-suave mb-5">
          Tudo pronto pra imprimir. Toque em cada pasta pra baixar os arquivos.
        </p>

        <div className="flex flex-col gap-4">
          {pastas.map((p) => (
            <div
              key={p.nome}
              className="rounded-2xl border-2 border-rosa-claro/70 bg-creme-claro/60 p-4"
            >
              <div className="flex items-start gap-3">
                <span className="grid place-items-center w-11 h-11 rounded-2xl bg-rosa-clarinho text-2xl shrink-0">
                  {p.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-extrabold text-tinta leading-tight">{p.nome}</h3>
                  <p className="text-xs text-tinta-suave mt-0.5">{p.resumo}</p>
                </div>
              </div>

              {p.itens?.length > 0 && (
                <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1">
                  {p.itens.map((it) => (
                    <li key={it} className="flex items-start gap-1.5 text-[0.78rem] text-tinta-suave">
                      <span className="text-verde-escuro shrink-0">✓</span>
                      <span className="leading-snug">{it}</span>
                    </li>
                  ))}
                </ul>
              )}

              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center justify-center gap-2 w-full rounded-full bg-gradient-to-br from-rosa to-rosa-forte text-white font-extrabold py-3 text-sm shadow-[0_8px_20px_rgba(255,26,108,0.32)] hover:scale-[1.02] active:scale-95 transition"
              >
                Abrir “{p.nome}” no Drive →
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-tinta-suave mt-7">
          Dúvidas? Nossa equipe de suporte está à sua disposição. Boa diversão! 💛
        </p>

        <p className="text-center text-xs opacity-60 mt-5">
          © {ano} Kit Casinhas de Papel. Todos os direitos reservados.
        </p>
      </motion.main>
    </div>
  )
}
