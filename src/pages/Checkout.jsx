import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { config } from '../config'
import { track, trackLead, metaTrack } from '../tracker'
import { usePrecos } from '../usePrecos'
import capa from '../assets/imgs/checkout-capa.png'
import depoimentosImg from '../assets/imgs/checkout-depoimentos.png'

const API = '/api' // backend PHP no mesmo domínio
const OVERLAY = '#c2477f' // cor do fundo do modal do PIX
const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

const DOMINIOS = [
  'gmail.com', 'hotmail.com', 'outlook.com', 'live.com',
  'yahoo.com', 'yahoo.com.br', 'icloud.com', 'bol.com.br', 'uol.com.br',
]

const MENSAGENS = [
  'Verificando seus dados...',
  'Validando número de telefone...',
  'Reservando seu acesso...',
  'Gerando código PIX seguro...',
  'Quase lá...',
]

const MENSAGENS_CARTAO = [
  'Verificando seus dados...',
  'Conectando com a operadora do cartão...',
  'Processando o pagamento com segurança...',
  'Confirmando a transação...',
  'Quase lá...',
]

// WhatsApp de suporte (formato internacional, sem símbolos)
const WHATS = '5561998221210'

// ----- Prova social (notificações que pipocam no canto) -----
const NOMES = [
  'Mariana', 'Juliana', 'Patrícia', 'Fernanda', 'Camila', 'Aline', 'Bruna',
  'Carla', 'Daniela', 'Renata', 'Tatiane', 'Vanessa', 'Letícia', 'Larissa',
  'Gabriela', 'Roberta', 'Simone', 'Cláudia', 'Adriana', 'Priscila', 'Sandra', 'Débora',
]
const CIDADES = [
  'São Paulo - SP', 'Rio de Janeiro - RJ', 'Belo Horizonte - MG', 'Curitiba - PR',
  'Porto Alegre - RS', 'Salvador - BA', 'Fortaleza - CE', 'Recife - PE',
  'Goiânia - GO', 'Brasília - DF', 'Campinas - SP', 'Manaus - AM', 'Belém - PA',
  'Florianópolis - SC', 'Natal - RN', 'Uberlândia - MG', 'Sorocaba - SP',
]
const rnd = (arr) => arr[Math.floor(Math.random() * arr.length)]
const rint = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

function gerarProva() {
  const tipo = rint(1, 4)
  const nome = rnd(NOMES)
  if (tipo === 1) return { icon: '🛒', titulo: `${rint(8, 19)} pessoas`, sub: 'estão finalizando a compra agora' }
  if (tipo === 2) return { icon: '💖', titulo: nome, sub: `de ${rnd(CIDADES)} acabou de comprar` }
  if (tipo === 3) return { icon: '✅', titulo: nome, sub: `liberou o acesso há ${rint(2, 9)} min` }
  return { icon: '🔥', titulo: `${rint(120, 280)} mães`, sub: 'compraram o kit nas últimas 24h' }
}

// Carrega o SDK do Mercado Pago uma única vez (campos seguros do cartão).
function carregarSdkMp() {
  return new Promise((resolve, reject) => {
    if (window.MercadoPago) return resolve()
    const existente = document.getElementById('mp-sdk')
    if (existente) {
      existente.addEventListener('load', () => resolve())
      existente.addEventListener('error', reject)
      return
    }
    const s = document.createElement('script')
    s.id = 'mp-sdk'
    s.src = 'https://sdk.mercadopago.com/js/v2'
    s.onload = () => resolve()
    s.onerror = reject
    document.head.appendChild(s)
  })
}

const mascaraTel = (v) =>
  v.replace(/\D/g, '').slice(0, 11)
    .replace(/(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d)/, '$1-$2')

const delay = (ms) => new Promise((r) => setTimeout(r, ms))

function PixLogo({ className = '' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path
        d="M24 4l6 6-6 6-6-6 6-6zM10 18l6 6-6 6-6-6 6-6zm28 0l6 6-6 6-6-6 6-6zM24 32l6 6-6 6-6-6 6-6z"
        fill="#32BCAD"
      />
    </svg>
  )
}

export default function Checkout() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const planoId = params.get('plano') === 'basico' ? 'basico' : 'vip'
  const promoAtiva = params.get('promo') === 'secreto' && planoId === 'vip' && !!config.checkout.promoVip
  const plano = promoAtiva ? config.checkout.promoVip : config.checkout.planos[planoId]
  const bumpsCfg = config.checkout.orderBumps || []

  // preços do servidor (mudáveis no config.php sem rebuild); cai no padrão se faltar
  const precos = usePrecos()
  const valorPlano = promoAtiva
    ? (precos.promo ?? config.checkout.promoVip.valor)
    : (precos[planoId] ?? plano.valor)
  const valorBump = (b) => precos.bumps?.[b.id] ?? b.valor

  const [form, setForm] = useState({ nome: '', email: '', tel: '' })
  const [bumps, setBumps] = useState({})
  const [pagamento, setPagamento] = useState('pix')
  const [etapa, setEtapa] = useState('form') // form | loading | pix
  const [msgIdx, setMsgIdx] = useState(0)
  const [erro, setErro] = useState('')
  const [pix, setPix] = useState(null)
  const [copiado, setCopiado] = useState(false)
  const [emailFoco, setEmailFoco] = useState(false)
  const [expira, setExpira] = useState(15 * 60)
  const [conferindo, setConferindo] = useState(false)
  const [avisoConf, setAvisoConf] = useState('')
  const [bonusSeg, setBonusSeg] = useState(() => {
    const PRAZO = 10 * 60
    try {
      const k = 'nx_bonus_expira'
      const agora = Math.floor(Date.now() / 1000)
      let exp = Number(localStorage.getItem(k))
      if (!exp || exp - agora <= 0 || exp - agora > PRAZO) {
        exp = agora + PRAZO
        localStorage.setItem(k, String(exp))
      }
      return exp - agora
    } catch {
      return 10 * 60
    }
  })
  const pollRef = useRef(null)
  const brickRef = useRef(null)        // controller do Card Payment Brick
  const liveRef = useRef({})           // valores frescos para o callback do brick

  const total = useMemo(() => {
    if (config.checkout?.modoTeste) return 0.01 // teste em produção: cobra 1 centavo
    const extra = bumpsCfg.reduce((s, b) => s + (bumps[b.id] ? valorBump(b) : 0), 0)
    return valorPlano + extra
  }, [bumps, valorPlano, bumpsCfg, precos])

  const itensPedido = useMemo(
    () => [
      { nome: plano.nome, valor: valorPlano },
      ...bumpsCfg.filter((b) => bumps[b.id]).map((b) => ({ nome: b.nome, valor: valorBump(b) })),
    ],
    [bumps, plano, bumpsCfg, valorPlano, precos],
  )

  const descricao = useMemo(() => itensPedido.map((i) => i.nome).join(' + '), [itensPedido])

  // ids dos order bumps marcados (ex: "album-copa,experimentos") — usado na entrega
  const bumpsSel = useMemo(
    () => bumpsCfg.filter((b) => bumps[b.id]).map((b) => b.id).join(','),
    [bumps, bumpsCfg],
  )

  // dados mínimos válidos para liberar o formulário de cartão (telefone é opcional)
  const dadosOk =
    form.nome.trim().length >= 3 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)

  // mantém os valores atuais acessíveis dentro do callback do brick
  liveRef.current = { form, total, descricao, bumpsSel }

  const set = (k) => (e) => {
    const v = k === 'tel' ? mascaraTel(e.target.value) : e.target.value
    setForm((f) => ({ ...f, [k]: v }))
  }
  const toggleBump = (id) => setBumps((b) => ({ ...b, [id]: !b[id] }))

  const sugestoes = useMemo(() => {
    const at = form.email.indexOf('@')
    if (at < 1) return []
    const local = form.email.slice(0, at)
    const dom = form.email.slice(at + 1).toLowerCase()
    return DOMINIOS.filter((d) => d.startsWith(dom) && d !== dom).slice(0, 6).map((d) => `${local}@${d}`)
  }, [form.email])

  // anima as mensagens de carregamento
  useEffect(() => {
    if (etapa !== 'loading') return
    setMsgIdx(0)
    const lista = pagamento === 'cartao' ? MENSAGENS_CARTAO : MENSAGENS
    const t = setInterval(() => setMsgIdx((i) => Math.min(i + 1, lista.length - 1)), 900)
    return () => clearInterval(t)
  }, [etapa, pagamento])

  // cronômetro do bônus (fica no topo; reinicia sozinho pra manter a urgência)
  useEffect(() => {
    const t = setInterval(() => {
      setBonusSeg((s) => {
        if (s <= 1) {
          try { localStorage.setItem('nx_bonus_expira', String(Math.floor(Date.now() / 1000) + 10 * 60)) } catch { /* ignore */ }
          return 10 * 60
        }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(t)
  }, [])

  // contador de expiração do PIX
  useEffect(() => {
    if (etapa !== 'pix') return
    const t = setInterval(() => setExpira((s) => (s > 0 ? s - 1 : 0)), 1000)
    return () => clearInterval(t)
  }, [etapa])

  // polling de status
  useEffect(() => {
    if (!pix?.id) return
    pollRef.current = setInterval(async () => {
      try {
        const r = await fetch(`${API}/status.php?id=${pix.id}`)
        const d = await r.json()
        if (d.status === 'approved') {
          clearInterval(pollRef.current)
          track('compra', { valor: total, via: 'pix' })
          metaTrack('Purchase', { value: total, currency: 'BRL' })
          navigate(`/obrigado?plano=${planoId}&bumps=${bumpsSel}`)
        }
      } catch {
        /* segue tentando */
      }
    }, 4000)
    return () => clearInterval(pollRef.current)
  }, [pix, navigate])

  // rastreia a abertura do checkout (uma vez)
  useEffect(() => {
    track('checkout', { plano: plano.nome })
    metaTrack('InitiateCheckout', { value: total, currency: 'BRL', content_name: plano.nome })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // captura o lead automaticamente conforme a pessoa digita (telefone inclusive),
  // com um atraso pra não sobrecarregar o servidor a cada tecla
  useEffect(() => {
    if (!form.nome.trim() && !form.email.trim() && !form.tel.trim()) return
    const t = setTimeout(() => {
      trackLead({ nome: form.nome, email: form.email, telefone: form.tel, plano: plano.nome })
    }, 1200)
    return () => clearTimeout(t)
  }, [form, plano.nome])

  // Envia o token do cartão (gerado pelo SDK) ao backend para cobrar.
  async function cobrarCartao(formData) {
    const { form: f, total: t, descricao: d, bumpsSel: bs } = liveRef.current
    setErro('')
    trackLead({ nome: f.nome, email: f.email, telefone: f.tel, plano: plano.nome })
    track('cartao', { valor: t })
    setEtapa('loading')
    try {
      const r = await fetch(`${API}/criar-cartao.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: formData.token,
          payment_method_id: formData.payment_method_id,
          issuer_id: formData.issuer_id,
          installments: formData.installments,
          transaction_amount: t,
          descricao: d,
          nome: f.nome,
          plano: planoId,
          bumps: bs,
          payer: {
            email: f.email || formData.payer?.email,
            identification: formData.payer?.identification,
          },
        }),
      })
      const res = await r.json()
      if (!r.ok) throw new Error(res.erro || 'Não foi possível processar o cartão.')

      if (res.status === 'approved') {
        track('compra', { valor: t, via: 'cartao' })
        metaTrack('Purchase', { value: t, currency: 'BRL' })
        navigate(`/obrigado?plano=${planoId}&bumps=${bumpsSel}`)
        return
      }
      if (res.status === 'in_process' || res.status === 'pending') {
        setEtapa('form')
        setErro('Seu pagamento está em análise. Assim que for aprovado, o acesso chega no seu e-mail. 💛')
        return
      }
      // rejected
      setEtapa('form')
      setErro('Pagamento recusado. Confira os dados do cartão, o limite, ou tente outro cartão. 💳')
    } catch (e) {
      setEtapa('form')
      setErro(e.message + ' (o cartão só funciona no servidor com PHP — teste após publicar no Hostinger).')
    }
  }

  // Monta/atualiza o Card Payment Brick do Mercado Pago.
  useEffect(() => {
    let cancelado = false
    const desmontar = () => {
      if (brickRef.current) {
        try { brickRef.current.unmount() } catch { /* já desmontado */ }
        brickRef.current = null
      }
    }

    if (pagamento !== 'cartao' || !dadosOk) {
      desmontar()
      return
    }

    ;(async () => {
      try {
        await carregarSdkMp()
        if (cancelado) return
        desmontar()
        const mp = new window.MercadoPago(config.mpPublicKey, { locale: 'pt-BR' })
        brickRef.current = await mp.bricks().create('cardPayment', 'cardBrickContainer', {
          initialization: {
            amount: total,
            payer: { email: form.email },
          },
          customization: {
            visual: { style: { theme: 'default' } },
            paymentMethods: { maxInstallments: 12 },
          },
          callbacks: {
            onReady: () => {},
            onError: (err) => console.error('Brick erro:', err),
            onSubmit: (formData) => cobrarCartao(formData),
          },
        })
      } catch {
        if (!cancelado) setErro('Não foi possível carregar o formulário de cartão. Atualize a página e tente de novo.')
      }
    })()

    return () => { cancelado = true; desmontar() }
    // recria quando muda o valor (parcelas/total) ou ao habilitar o cartão
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pagamento, dadosOk, total])

  async function gerarPix() {
    setErro('')
    if (form.nome.trim().length < 3) return setErro('Informe seu nome completo.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setErro('E-mail inválido.')
    // telefone é opcional; só valida se a pessoa começou a digitar
    const digitosTel = form.tel.replace(/\D/g, '')
    if (digitosTel.length > 0 && digitosTel.length < 10) return setErro('Telefone incompleto — confira o DDD ou deixe em branco.')

    trackLead({ nome: form.nome, email: form.email, telefone: form.tel, plano: plano.nome })
    track('pix', { valor: total })
    setEtapa('loading')
    try {
      const [d] = await Promise.all([
        fetch(`${API}/criar-pix.php`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            nome: form.nome,
            email: form.email,
            telefone: form.tel,
            descricao,
            valor: total,
            plano: planoId,
            bumps: bumpsSel,
          }),
        }).then(async (r) => {
          const j = await r.json()
          if (!r.ok) throw new Error(j.erro || 'Não foi possível gerar o PIX.')
          return j
        }),
        delay(4200), // tempo mínimo da animação de carregamento
      ])
      setPix(d)
      setExpira(15 * 60)
      setEtapa('pix')
    } catch (e) {
      setErro(
        e.message + ' (o PIX só funciona no servidor com PHP — teste após publicar no Hostinger).',
      )
      setEtapa('form')
    }
  }

  // Modo teste: pula o pagamento e age como se tivesse sido aprovado.
  async function simularPago() {
    setErro('')
    if (form.nome.trim().length < 3) return setErro('Informe seu nome completo.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setErro('E-mail inválido.')

    trackLead({ nome: form.nome, email: form.email, telefone: form.tel, plano: plano.nome })
    setEtapa('loading')
    try {
      await Promise.all([
        fetch(`${API}/simular.php`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nome: form.nome, email: form.email, plano: planoId, bumps: bumpsSel }),
        }).then((r) => r.json()).then((d) => { if (d.email_erro) console.warn('E-mail (teste):', d.email_erro) }),
        delay(2500),
      ])
    } catch (e) {
      console.warn('Simulação:', e)
    }
    track('compra', { valor: total, via: 'simulado' })
    navigate(`/obrigado?plano=${planoId}&bumps=${bumpsSel}`)
  }

  async function confirmarManual() {
    if (!pix?.id) return
    setConferindo(true)
    setAvisoConf('')
    try {
      const r = await fetch(`${API}/status.php?id=${pix.id}`)
      const d = await r.json()
      if (d.status === 'approved') {
        track('compra', { valor: total, via: 'pix' })
        metaTrack('Purchase', { value: total, currency: 'BRL' })
        return navigate(`/obrigado?plano=${planoId}&bumps=${bumpsSel}`)
      }
      setAvisoConf('Ainda não identificamos o pagamento. Se você já pagou, aguarde alguns segundos. 💛')
    } catch {
      setAvisoConf('Não foi possível verificar agora. Tente novamente em instantes.')
    } finally {
      setConferindo(false)
    }
  }

  async function copiar() {
    try {
      await navigator.clipboard.writeText(pix.qr_code)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2500)
    } catch {
      /* navegador pode bloquear */
    }
  }

  const inputCls =
    'w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-rosa focus:ring-2 focus:ring-rosa/20 transition'
  const card = 'bg-white rounded-2xl shadow-sm border border-rosa-claro/60 p-5'

  const dataHoje = new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' })
  const mm = String(Math.floor(expira / 60)).padStart(2, '0')
  const ss = String(expira % 60).padStart(2, '0')
  const bonusMM = String(Math.floor(bonusSeg / 60)).padStart(2, '0')
  const bonusSS = String(bonusSeg % 60).padStart(2, '0')

  return (
    <div className="min-h-screen bg-creme-claro">
      {/* ===== Barra fixa: cronômetro do bônus ===== */}
      <div className="sticky top-0 z-40 bg-gradient-to-r from-rosa-forte via-rosa to-rosa-forte text-white shadow-lg">
        <div className="max-w-lg mx-auto px-4 py-2 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 text-center">
          <span className="text-lg leading-none">🎁</span>
          <span className="font-extrabold text-[0.72rem] sm:text-sm uppercase tracking-wide">Seu bônus expira em:</span>
          <span className="font-black tabular-nums text-base sm:text-lg bg-white/25 rounded-lg px-2 py-0.5 shadow-inner">
            {bonusMM}:{bonusSS}
          </span>
        </div>
      </div>

      <main className="max-w-lg mx-auto px-4 py-5 flex flex-col gap-4">
        <img src={capa} alt="Kit Casinhas em PDF — compra rápida, segura e acesso imediato" className="w-full rounded-2xl shadow-sm" />

        {config.checkout?.modoTeste && (
          <div className="bg-amarelo/30 border border-amarelo rounded-xl px-4 py-2 text-center text-sm font-bold text-tinta">
            🧪 Modo teste — cobrança real de apenas R$ 0,01
          </div>
        )}

        <VendoAgora />

        {/* Resumo */}
        <section className={card}>
          <h2 className="font-extrabold text-tinta mb-3 flex items-center gap-2">🧾 Resumo do pedido</h2>
          {promoAtiva && (
            <div className="flex items-center justify-center gap-1.5 bg-verde/15 text-verde-escuro text-xs font-extrabold rounded-lg py-1.5 mb-2">
              🔓 Desconto secreto aplicado!
            </div>
          )}
          <div className="flex items-center justify-between bg-rosa-clarinho rounded-xl px-4 py-3">
            <span className="font-bold text-rosa-forte text-sm uppercase">{plano.nome}</span>
            <span className="font-extrabold text-tinta">
              {promoAtiva && plano.de && <s className="text-tinta-suave font-medium mr-1.5">{brl(plano.de)}</s>}
              {brl(valorPlano)}
            </span>
          </div>
          {bumpsCfg.filter((b) => bumps[b.id]).map((b) => (
            <div key={b.id} className="flex items-center justify-between px-4 py-2 text-sm text-tinta-suave">
              <span>+ {b.nome}</span>
              <span className="font-semibold">{brl(valorBump(b))}</span>
            </div>
          ))}
          <div className="flex items-center justify-between border-t border-dashed border-gray-200 mt-3 pt-3">
            <span className="font-bold text-tinta">Total</span>
            <span className="text-2xl font-black text-verde-escuro">{brl(total)}</span>
          </div>
        </section>

        {/* Selos de confiança */}
        <section className="grid grid-cols-3 gap-2">
          {[
            { icon: '🔒', t: 'Compra', b: '100% Segura' },
            { icon: '⚡', t: 'Acesso', b: 'Imediato' },
            { icon: '💛', t: 'Garantia', b: '7 dias' },
          ].map((s) => (
            <div key={s.b} className="bg-white rounded-xl border border-rosa-claro/50 shadow-sm py-2.5 px-1 text-center">
              <div className="text-xl leading-none">{s.icon}</div>
              <p className="text-[0.62rem] text-tinta-suave mt-1 leading-tight">{s.t}</p>
              <p className="text-[0.72rem] font-extrabold text-tinta leading-tight">{s.b}</p>
            </div>
          ))}
        </section>

        {/* Avaliação / autoridade */}
        <div className="flex items-center justify-center gap-2 text-sm">
          <span className="text-amarelo text-base tracking-tight">★★★★★</span>
          <span className="font-extrabold text-tinta">4,9/5</span>
          <span className="text-tinta-suave text-xs">· +12.000 famílias felizes 💛</span>
        </div>

        {/* Identificação — nome, e-mail, telefone */}
        <section className={card}>
          <h2 className="font-extrabold text-tinta mb-3 flex items-center gap-2">👤 Identificação</h2>
          <div className="flex flex-col gap-3">
            <input className={inputCls} placeholder="Nome completo" value={form.nome} onChange={set('nome')} />
            <div className="relative">
              <input
                className={inputCls}
                type="email"
                placeholder="Seu melhor e-mail"
                value={form.email}
                onChange={set('email')}
                onFocus={() => setEmailFoco(true)}
                onBlur={() => setTimeout(() => setEmailFoco(false), 120)}
                autoComplete="off"
              />
              {emailFoco && sugestoes.length > 0 && (
                <ul className="absolute z-20 left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
                  {sugestoes.map((s) => (
                    <li key={s}>
                      <button
                        type="button"
                        onMouseDown={(e) => {
                          e.preventDefault()
                          setForm((f) => ({ ...f, email: s }))
                          setEmailFoco(false)
                        }}
                        className="w-full text-left px-4 py-2.5 text-sm hover:bg-rosa-clarinho transition flex items-center gap-2"
                      >
                        <span className="text-rosa">@</span>
                        {s}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="grid grid-cols-[auto_1fr] gap-3">
              <span className="flex items-center gap-1.5 rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm text-tinta-suave">🇧🇷 +55</span>
              <input className={inputCls} placeholder="(00) 00000-0000 — opcional" value={form.tel} onChange={set('tel')} inputMode="numeric" />
            </div>
            <p className="text-xs text-tinta-suave">📩 O acesso é enviado para o seu <strong>e-mail</strong> assim que o pagamento for aprovado. O telefone é opcional (pra receber também no WhatsApp).</p>
          </div>
        </section>

        {/* Order bumps */}
        {bumpsCfg.length > 0 && (
          <section className={card.replace('border-rosa-claro/60', 'border-amarelo/60')}>
            <h2 className="font-extrabold text-center text-rosa-forte mb-4 text-lg">🎁 Oferta especial para você!</h2>
            <div className="flex flex-col gap-4">
              {bumpsCfg.map((b) => {
                const on = !!bumps[b.id]
                return (
                  <div key={b.id} className={`rounded-2xl border-2 p-3 transition ${on ? 'border-verde bg-verde/5' : 'border-dashed border-gray-300 bg-white'}`}>
                    <div className="flex gap-3">
                      {b.img && <img src={b.img} alt={b.nome} loading="lazy" className="w-20 h-20 rounded-xl object-cover shrink-0 ring-1 ring-black/5" />}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-bold text-tinta leading-tight">{b.nome}</h3>
                        <p className="text-xs text-tinta-suave mt-0.5 line-clamp-2">{b.desc}</p>
                        <p className="text-sm mt-1">
                          {b.de > valorBump(b) && <s className="text-tinta-suave mr-1.5">{brl(b.de)}</s>}
                          <span className="font-extrabold text-verde-escuro">{brl(valorBump(b))}</span>
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleBump(b.id)}
                      className={`mt-3 w-full rounded-full py-2.5 text-sm font-extrabold uppercase tracking-wide transition ${on ? 'bg-verde/15 text-verde-escuro border-2 border-verde' : 'brilho-cta text-white bg-gradient-to-br from-verde to-verde-escuro shadow-[0_8px_20px_rgba(45,199,140,0.35)]'}`}
                    >
                      {on ? '✓ Adicionado ao pedido' : b.btn || 'Quero aproveitar'}
                    </button>
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {/* Pagamento */}
        <section className={card}>
          <h2 className="font-extrabold text-tinta mb-3 flex items-center gap-2">💳 Forma de pagamento</h2>
          <div className="grid grid-cols-2 gap-3 mb-4">
            <button type="button" onClick={() => setPagamento('pix')} className={`rounded-xl border-2 py-3 font-bold text-sm flex items-center justify-center gap-2 transition ${pagamento === 'pix' ? 'border-rosa bg-rosa-clarinho text-rosa-forte' : 'border-gray-200 text-tinta-suave'}`}>⚡ PIX</button>
            <button type="button" onClick={() => setPagamento('cartao')} className={`rounded-xl border-2 py-3 font-bold text-sm flex items-center justify-center gap-2 transition ${pagamento === 'cartao' ? 'border-rosa bg-rosa-clarinho text-rosa-forte' : 'border-gray-200 text-tinta-suave'}`}>💳 Cartão de Crédito</button>
          </div>

          {pagamento === 'pix' ? (
            <>
              <div className="bg-rosa-clarinho/60 rounded-xl p-4 text-sm text-tinta-suave mb-4 space-y-1.5">
                <p className="font-semibold text-tinta">Pagamento somente à vista</p>
                <p>• A liberação da compra ocorre após a confirmação do pagamento.</p>
                <p>• Ao gerar o código, atente para a data de expiração.</p>
                <p className="font-semibold text-tinta">Pagamento à vista: <span className="text-verde-escuro">{brl(total)}</span></p>
              </div>
              {erro && <p className="text-sm text-rosa-forte bg-rosa-claro/50 rounded-lg px-3 py-2 mb-3">⚠️ {erro}</p>}
              <button type="button" onClick={gerarPix} className="brilho-cta pulsar w-full rounded-full bg-gradient-to-br from-verde to-verde-escuro text-white font-extrabold py-4 text-lg shadow-[0_12px_30px_rgba(45,199,140,0.4)]">
                Gerar Pix · {brl(total)}
              </button>
            </>
          ) : (
            <>
              {!dadosOk && (
                <div className="bg-amarelo/15 rounded-xl p-4 text-sm text-tinta-suave text-center mb-4">
                  👆 Preencha <strong>nome e e-mail</strong> acima para liberar o pagamento com cartão.
                </div>
              )}
              {erro && <p className="text-sm text-rosa-forte bg-rosa-claro/50 rounded-lg px-3 py-2 mb-3">⚠️ {erro}</p>}
              {/* O formulário do cartão é renderizado pelo Mercado Pago dentro deste box (campos seguros). */}
              <div id="cardBrickContainer" className={dadosOk ? '' : 'opacity-40 pointer-events-none'} />
              <p className="text-center text-xs text-tinta-suave mt-3 flex items-center justify-center gap-1.5">🔒 Seus dados são protegidos e criptografados pelo Mercado Pago.</p>
            </>
          )}
        </section>

        {config.checkout?.modoTeste && (
          <button
            type="button"
            onClick={simularPago}
            className="w-full rounded-full border-2 border-dashed border-tinta-suave/50 text-tinta-suave font-bold py-3 text-sm hover:bg-black/5 transition"
          >
            ⏭️ Simular pagamento aprovado (pular pagamento)
          </button>
        )}

        <p className="text-center text-xs text-tinta-suave flex items-center justify-center gap-1.5">🔒 Pagamento 100% seguro · processado pelo Mercado Pago</p>

        {/* Depoimentos */}
        <section className="mt-2">
          <h2 className="text-center font-extrabold text-rosa-forte text-lg mb-4">O que dizem nossos clientes 💬</h2>
          <img
            src={depoimentosImg}
            alt="Depoimentos de clientes: Fabiana Aquino, Ana Julia D. Almeida e João Guilherme, todos com 5 estrelas, mostrando as casinhas montadas com suas filhas."
            loading="lazy"
            className="w-full rounded-2xl"
          />
        </section>
      </main>

      {/* ===== Overlay de carregamento ===== */}
      <AnimatePresence>
        {etapa === 'loading' && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6 text-center"
            style={{ backgroundColor: OVERLAY }}
          >
            <div className="w-16 h-16 rounded-full border-4 border-white/40 border-t-white animate-spin mb-6" />
            <AnimatePresence mode="wait">
              <motion.p
                key={msgIdx}
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                className="text-white font-bold text-lg"
              >
                {(pagamento === 'cartao' ? MENSAGENS_CARTAO : MENSAGENS)[msgIdx]}
              </motion.p>
            </AnimatePresence>
            <p className="text-white/70 text-sm mt-2">Aguarde, não feche esta página…</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===== Modal do PIX ===== */}
      <AnimatePresence>
        {etapa === 'pix' && pix && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto py-8 px-4"
            style={{ backgroundColor: OVERLAY }}
          >
            <button
              type="button"
              onClick={() => setEtapa('form')}
              className="fixed top-4 right-4 z-10 w-9 h-9 grid place-items-center rounded-full bg-white/90 text-tinta shadow"
              aria-label="Fechar"
            >
              ✕
            </button>

            <motion.div
              initial={{ scale: 0.96, y: 14 }} animate={{ scale: 1, y: 0 }}
              className="relative bg-white rounded-2xl max-w-md mx-auto p-6 shadow-2xl"
            >
              <PixLogo className="w-10 h-10" />

              <Divider />

              <div className="flex items-start justify-between">
                <h3 className="text-lg font-bold text-tinta">Pagamento via Pix</h3>
                <div className="text-right text-[0.7rem] text-tinta-suave leading-tight">
                  <p>📅 {dataHoje}</p>
                  <p className="truncate max-w-[120px]">ID {pix.id}</p>
                </div>
              </div>
              <p className="font-bold text-tinta mt-3 break-words">{form.nome}</p>
              <p className="text-sm text-tinta-suave flex items-center gap-1.5">✉️ {form.email}</p>

              <Divider />

              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[0.7rem] font-bold text-tinta-suave uppercase">Total</p>
                  <p className="text-2xl font-black text-rosa-forte">{brl(total)}</p>
                </div>
                <div className="text-right">
                  <p className="text-[0.7rem] font-bold text-tinta-suave uppercase">Expira em</p>
                  <p className="flex items-center gap-1 justify-end mt-1">
                    <span className="bg-rosa text-white font-bold rounded px-1.5 py-0.5 text-sm tabular-nums">{mm}</span>
                    <span className="text-rosa font-bold">:</span>
                    <span className="bg-rosa text-white font-bold rounded px-1.5 py-0.5 text-sm tabular-nums">{ss}</span>
                  </p>
                </div>
              </div>

              <p className="text-center text-sm text-tinta-suave mt-5 mb-3">
                Escaneie o QR CODE ou <span className="text-rosa font-semibold">copie o código</span>
              </p>

              {pix.qr_code_base64 && (
                <img src={`data:image/png;base64,${pix.qr_code_base64}`} alt="QR Code PIX" className="mx-auto w-44 h-44" />
              )}

              <div className="mt-4 flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2">
                <span className="text-xs text-tinta-suave truncate flex-1">{pix.qr_code}</span>
              </div>

              <button type="button" onClick={copiar} className="mt-3 w-full rounded-full bg-rosa text-white font-bold py-2.5 text-sm flex items-center justify-center gap-2">
                {copiado ? '✓ Código copiado!' : 'Copiar código 📋'}
              </button>
              <button type="button" onClick={confirmarManual} disabled={conferindo} className="mt-2 w-full rounded-full bg-gradient-to-br from-rosa to-rosa-forte text-white font-bold py-2.5 text-sm disabled:opacity-60">
                {conferindo ? 'Verificando…' : 'Confirmar Pagamento ✓'}
              </button>
              {avisoConf && <p className="text-xs text-tinta-suave text-center mt-2">{avisoConf}</p>}

              <p className="text-sm font-semibold text-tinta mt-5 mb-3">Para finalizar sua compra, compense o Pix no prazo limite.</p>
              <ol className="space-y-2.5">
                {['Abra o app do seu banco e entre no ambiente Pix;', 'Escolha Pagar com QR Code e aponte a câmera para o código acima, ou cole o código identificador da transação;', 'Confirme as informações e finalize sua compra.'].map((t, i) => (
                  <li key={i} className="flex gap-2 text-xs text-tinta-suave">
                    <span className="shrink-0 bg-rosa text-white font-bold rounded-full px-2 py-0.5 text-[0.6rem] uppercase h-fit">Passo {i + 1}</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ol>

              <Divider />

              <div className="space-y-2.5">
                {itensPedido.map((it, i) => (
                  <div key={i} className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-semibold text-tinta leading-tight">{it.nome}</p>
                      <p className="text-[0.7rem] text-tinta-suave">Qtd. 1</p>
                    </div>
                    <span className="text-sm font-bold text-tinta whitespace-nowrap">{brl(it.valor)}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between border-t border-dashed border-gray-200 pt-2.5">
                  <span className="font-bold text-tinta">Total</span>
                  <span className="font-black text-tinta">{brl(total)}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===== Prova social flutuante + WhatsApp ===== */}
      <ProvaSocial />
      <BotaoWhats />
    </div>
  )
}

// Contador de pessoas vendo a página (ao vivo, com leve flutuação)
function VendoAgora() {
  const [n, setN] = useState(() => rint(28, 46))
  useEffect(() => {
    const t = setInterval(() => setN((v) => Math.min(63, Math.max(19, v + rint(-3, 3)))), 3000)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="flex items-center justify-center gap-2 text-xs text-tinta-suave -mt-1">
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-verde opacity-70" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-verde" />
      </span>
      <span><strong className="text-verde-escuro">{n} pessoas</strong> vendo esta página agora</span>
    </div>
  )
}

// Notificações de prova social que pipocam no canto inferior esquerdo
function ProvaSocial() {
  const [msg, setMsg] = useState(null)
  const [visivel, setVisivel] = useState(false)
  useEffect(() => {
    let tEsconde, tProx
    const ciclo = () => {
      setMsg(gerarProva())
      setVisivel(true)
      tEsconde = setTimeout(() => setVisivel(false), 4500)
      tProx = setTimeout(ciclo, 4500 + rint(2500, 6000))
    }
    const inicio = setTimeout(ciclo, 3000)
    return () => { clearTimeout(inicio); clearTimeout(tEsconde); clearTimeout(tProx) }
  }, [])
  return (
    <AnimatePresence>
      {visivel && msg && (
        <motion.div
          initial={{ opacity: 0, x: -28, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -28, scale: 0.96 }}
          className="fixed bottom-4 left-3 z-40 max-w-[270px] bg-white rounded-2xl shadow-xl border border-rosa-claro/60 pl-3 pr-4 py-2.5 flex items-center gap-3"
        >
          <span className="grid place-items-center w-9 h-9 rounded-full bg-rosa-clarinho text-lg shrink-0">{msg.icon}</span>
          <div className="text-[0.78rem] text-tinta leading-snug min-w-0">
            <p className="font-bold truncate">{msg.titulo}</p>
            <p className="text-tinta-suave leading-tight">{msg.sub}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function BotaoWhats() {
  const texto = encodeURIComponent('Olá! Tenho uma dúvida sobre o Kit Casinhas de Papel 💛')
  return (
    <a
      href={`https://wa.me/${WHATS}?text=${texto}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full bg-[#25D366] text-white font-bold shadow-[0_8px_24px_rgba(37,211,102,0.5)] pl-3 pr-4 py-3 hover:scale-105 active:scale-95 transition"
    >
      <svg viewBox="0 0 32 32" className="w-6 h-6 fill-white" aria-hidden>
        <path d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.1 1.6 5.9L4 29l8.3-1.6c1.7.9 3.6 1.4 5.7 1.4 6.6 0 12-5.4 12-12S22.6 3 16 3zm0 21.8c-1.8 0-3.5-.5-5-1.3l-.4-.2-4.9 1 1-4.8-.2-.4c-.9-1.5-1.4-3.3-1.4-5.1 0-5.4 4.5-9.8 9.9-9.8 5.4 0 9.8 4.4 9.8 9.9 0 5.4-4.4 9.8-9.8 9.8zm5.4-7.3c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3z" />
      </svg>
      <span className="text-sm">Dúvidas?</span>
    </a>
  )
}

// Divisor estilo "ticket" com recortes laterais
function Divider() {
  return (
    <div className="relative -mx-6 my-5">
      <div className="border-t-2 border-dashed border-gray-200 mx-3" />
      <span className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 rounded-full" style={{ backgroundColor: OVERLAY }} />
      <span className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-6 h-6 rounded-full" style={{ backgroundColor: OVERLAY }} />
    </div>
  )
}
