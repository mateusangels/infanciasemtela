import { useCallback, useEffect, useRef, useState } from 'react'

const API = '/api/admin.php'
const TOKEN_KEY = 'nx_admin_token'

const fmtHora = (ts) => new Date(ts * 1000).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
const fmtData = (ts) => new Date(ts * 1000).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
const fmtTempo = (s) => (s < 60 ? `${s}s` : s < 3600 ? `${Math.floor(s / 60)}min` : `${Math.floor(s / 3600)}h`)
const soDigitos = (t) => (t || '').replace(/\D/g, '')

const dispositivo = (ua = '') =>
  /mobile|android|iphone|ipad/i.test(ua) ? '📱' : '💻'

const ROTULO_EVENTO = {
  pageview: 'Visitou página',
  checkout: 'Abriu checkout',
  pix: 'Gerou PIX',
  cartao: 'Tentou cartão',
  compra: 'Comprou ✅',
  lead: 'Preencheu dados',
}

export default function Admin() {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '')
  const [dados, setDados] = useState(null)
  const [erro, setErro] = useState('')
  const [atualizadoEm, setAtualizadoEm] = useState(null)
  const timer = useRef(null)

  const carregar = useCallback(async (tk) => {
    try {
      const r = await fetch(`${API}?action=data`, { headers: { 'X-Admin-Token': tk } })
      if (r.status === 401) {
        localStorage.removeItem(TOKEN_KEY)
        setToken('')
        setErro('Sessão expirada. Entre novamente.')
        return
      }
      const d = await r.json()
      if (!r.ok) throw new Error(d.erro || 'Falha ao carregar.')
      setDados(d)
      setAtualizadoEm(Date.now())
      setErro('')
    } catch (e) {
      setErro(e.message)
    }
  }, [])

  useEffect(() => {
    if (!token) return
    carregar(token)
    timer.current = setInterval(() => carregar(token), 5000) // "ao vivo" a cada 5s
    return () => clearInterval(timer.current)
  }, [token, carregar])

  if (!token) {
    return <Login onEntrar={(tk) => { localStorage.setItem(TOKEN_KEY, tk); setToken(tk) }} erroInicial={erro} />
  }

  const c = dados?.cards
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-black flex items-center gap-2">📊 Painel — Casinhas de Papel</h1>
            <p className="text-xs text-slate-400 mt-0.5">
              {atualizadoEm ? `Ao vivo · atualizado ${new Date(atualizadoEm).toLocaleTimeString('pt-BR')}` : 'Carregando…'}
              {erro && <span className="text-rose-400"> · {erro}</span>}
            </p>
          </div>
          <button
            onClick={() => { localStorage.removeItem(TOKEN_KEY); setToken(''); clearInterval(timer.current) }}
            className="text-sm bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg transition"
          >
            Sair
          </button>
        </header>

        {!dados ? (
          <p className="text-slate-400">Carregando dados…</p>
        ) : (
          <div className="flex flex-col gap-6">
            {/* Cartões */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <Card cor="emerald" titulo="Online agora" valor={c.online} sub="pessoas no site" pulse />
              <Card cor="sky" titulo="Visitantes hoje" valor={c.visHoje} sub={`${c.visTotal} no total`} />
              <Card cor="violet" titulo="Leads hoje" valor={c.leadsHoje} sub={`${c.leadsTotal} no total`} />
              <Card cor="rose" titulo="Compras hoje" valor={c.comprasHoje} sub={`${c.comprasTotal} no total`} />
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Funil */}
              <Painel titulo="Funil de hoje">
                <Funil funil={dados.funil} />
              </Painel>

              {/* Pageviews por dia */}
              <Painel titulo="Visitas (7 dias)">
                <Barras dados={dados.porDia} />
              </Painel>
            </div>

            {/* Ao vivo */}
            <Painel titulo={`🟢 Ao vivo — ${dados.aoVivo.length} ${dados.aoVivo.length === 1 ? 'pessoa' : 'pessoas'}`}>
              {dados.aoVivo.length === 0 ? (
                <p className="text-slate-500 text-sm">Ninguém online neste instante.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="text-slate-400 text-xs uppercase">
                      <tr className="text-left">
                        <th className="py-2 pr-3">Página</th>
                        <th className="py-2 pr-3">Origem</th>
                        <th className="py-2 pr-3">Tempo</th>
                        <th className="py-2 pr-3">Disp.</th>
                        <th className="py-2 pr-3">IP</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dados.aoVivo.map((v, i) => (
                        <tr key={i} className="border-t border-slate-800">
                          <td className="py-2 pr-3 font-medium text-emerald-300">{v.pagina}</td>
                          <td className="py-2 pr-3 text-slate-300 max-w-[180px] truncate">{v.ref}</td>
                          <td className="py-2 pr-3 text-slate-400">{fmtTempo(v.tempo)}</td>
                          <td className="py-2 pr-3">{dispositivo(v.ua)}</td>
                          <td className="py-2 pr-3 text-slate-500 text-xs">{v.ip}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Painel>

            {/* Leads */}
            <Painel titulo={`👥 Leads cadastrados (${dados.leads.length})`}>
              {dados.leads.length === 0 ? (
                <p className="text-slate-500 text-sm">Nenhum lead capturado ainda.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="text-slate-400 text-xs uppercase">
                      <tr className="text-left">
                        <th className="py-2 pr-3">Nome</th>
                        <th className="py-2 pr-3">E-mail</th>
                        <th className="py-2 pr-3">Telefone</th>
                        <th className="py-2 pr-3">Plano</th>
                        <th className="py-2 pr-3">Quando</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dados.leads.map((l, i) => (
                        <tr key={i} className="border-t border-slate-800">
                          <td className="py-2 pr-3 font-medium flex items-center gap-1.5">
                            {l.online && <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />}
                            {l.nome || <span className="text-slate-600">—</span>}
                          </td>
                          <td className="py-2 pr-3 text-slate-300">
                            {l.email ? <a className="hover:text-sky-300 underline" href={`mailto:${l.email}`}>{l.email}</a> : <span className="text-slate-600">—</span>}
                          </td>
                          <td className="py-2 pr-3">
                            {l.telefone
                              ? <a className="text-emerald-300 hover:text-emerald-200 underline" target="_blank" rel="noreferrer" href={`https://wa.me/55${soDigitos(l.telefone)}`}>{l.telefone}</a>
                              : <span className="text-slate-600">—</span>}
                          </td>
                          <td className="py-2 pr-3 text-slate-400 max-w-[160px] truncate">{l.plano || '—'}</td>
                          <td className="py-2 pr-3 text-slate-500 text-xs whitespace-nowrap">{fmtData(l.quando)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Painel>

            {/* Eventos recentes */}
            <Painel titulo="⚡ Atividade recente">
              <ul className="text-sm divide-y divide-slate-800">
                {dados.eventos.map((e, i) => (
                  <li key={i} className="py-1.5 flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 min-w-0">
                      <span className="text-slate-500 text-xs font-mono shrink-0">#{e.visitor}</span>
                      <span className={e.tipo === 'compra' ? 'text-emerald-300 font-semibold' : 'text-slate-300'}>
                        {ROTULO_EVENTO[e.tipo] || e.tipo}
                      </span>
                      <span className="text-slate-600 truncate hidden sm:inline">{e.pagina}</span>
                    </span>
                    <span className="text-slate-500 text-xs whitespace-nowrap">{fmtHora(e.quando)}</span>
                  </li>
                ))}
              </ul>
            </Painel>

            <p className="text-center text-xs text-slate-600 py-4">
              Dados próprios (first-party). Atualiza sozinho a cada 5 segundos.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

/* ---------- Login ---------- */
function Login({ onEntrar, erroInicial }) {
  const [usuario, setUsuario] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState(erroInicial || '')
  const [carregando, setCarregando] = useState(false)

  const entrar = async (e) => {
    e.preventDefault()
    setErro('')
    setCarregando(true)
    try {
      const r = await fetch(`${API}?action=login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usuario, senha }),
      })
      const d = await r.json()
      if (!r.ok) throw new Error(d.erro || 'Não foi possível entrar.')
      onEntrar(d.token)
    } catch (err) {
      setErro(err.message)
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
      <form onSubmit={entrar} className="bg-slate-900 border border-slate-800 rounded-2xl p-8 w-full max-w-sm shadow-2xl">
        <h1 className="text-xl font-black text-center mb-1">🔒 Painel Admin</h1>
        <p className="text-center text-slate-400 text-sm mb-6">Casinhas de Papel</p>
        <label className="block text-xs text-slate-400 mb-1">Usuário</label>
        <input
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          autoFocus
          className="w-full mb-4 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-sky-500"
        />
        <label className="block text-xs text-slate-400 mb-1">Senha</label>
        <input
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          className="w-full mb-5 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-sky-500"
        />
        {erro && <p className="text-rose-400 text-sm mb-3">{erro}</p>}
        <button
          disabled={carregando}
          className="w-full bg-sky-600 hover:bg-sky-500 disabled:opacity-60 rounded-lg py-2.5 font-bold text-sm transition"
        >
          {carregando ? 'Entrando…' : 'Entrar'}
        </button>
      </form>
    </div>
  )
}

/* ---------- Blocos ---------- */
const CORES = {
  emerald: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 text-emerald-300',
  sky: 'from-sky-500/20 to-sky-500/5 border-sky-500/30 text-sky-300',
  violet: 'from-violet-500/20 to-violet-500/5 border-violet-500/30 text-violet-300',
  rose: 'from-rose-500/20 to-rose-500/5 border-rose-500/30 text-rose-300',
}
function Card({ cor, titulo, valor, sub, pulse }) {
  return (
    <div className={`bg-gradient-to-br ${CORES[cor]} border rounded-2xl p-4`}>
      <p className="text-xs uppercase tracking-wide opacity-80 flex items-center gap-1.5">
        {pulse && <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse inline-block" />}
        {titulo}
      </p>
      <p className="text-3xl font-black mt-1 text-white">{valor}</p>
      <p className="text-xs text-slate-400 mt-0.5">{sub}</p>
    </div>
  )
}

function Painel({ titulo, children }) {
  return (
    <section className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
      <h2 className="font-bold mb-4 text-slate-200">{titulo}</h2>
      {children}
    </section>
  )
}

function Funil({ funil }) {
  const etapas = [
    { k: 'pageview', label: 'Visitaram', cor: 'bg-sky-500' },
    { k: 'checkout', label: 'Abriram checkout', cor: 'bg-violet-500' },
    { k: 'pix', label: 'Geraram PIX', cor: 'bg-amber-500' },
    { k: 'cartao', label: 'Tentaram cartão', cor: 'bg-fuchsia-500' },
    { k: 'compra', label: 'Compraram', cor: 'bg-emerald-500' },
  ]
  const max = Math.max(1, funil.pageview || 0, ...etapas.map((e) => funil[e.k] || 0))
  return (
    <div className="flex flex-col gap-2.5">
      {etapas.map((e) => {
        const v = funil[e.k] || 0
        return (
          <div key={e.k}>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">{e.label}</span>
              <span className="text-slate-400 font-semibold">{v}</span>
            </div>
            <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
              <div className={`h-full ${e.cor} rounded-full transition-all`} style={{ width: `${Math.round((v / max) * 100)}%` }} />
            </div>
          </div>
        )
      })}
    </div>
  )
}

function Barras({ dados }) {
  const max = Math.max(1, ...dados.map((d) => d.total))
  return (
    <div className="flex items-end justify-between gap-2 h-32">
      {dados.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
          <span className="text-xs text-slate-400">{d.total}</span>
          <div className="w-full bg-slate-800 rounded-t-md flex items-end" style={{ height: '100%' }}>
            <div className="w-full bg-gradient-to-t from-sky-600 to-sky-400 rounded-t-md transition-all" style={{ height: `${Math.round((d.total / max) * 100)}%` }} />
          </div>
          <span className="text-[0.65rem] text-slate-500">{d.dia}</span>
        </div>
      ))}
    </div>
  )
}
