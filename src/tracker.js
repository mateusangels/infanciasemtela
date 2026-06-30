// ============================================================
//  Analytics first-party (próprio) — envia eventos pro backend.
//  Leve: usa sendBeacon (não bloqueia a página) e manda "ping"
//  de presença a cada 25s só pra alimentar o "ao vivo".
// ============================================================
const API = '/api/track.php'

function vid() {
  try {
    let v = localStorage.getItem('nx_vid')
    if (!v) {
      v = (crypto.randomUUID && crypto.randomUUID()) || `${Date.now()}-${Math.random().toString(16).slice(2)}`
      localStorage.setItem('nx_vid', v)
    }
    return v
  } catch {
    return 'anon'
  }
}

function enviar(payload) {
  try {
    const body = JSON.stringify({ visitor: vid(), ...payload })
    if (navigator.sendBeacon) {
      navigator.sendBeacon(API, new Blob([body], { type: 'application/json' }))
    } else {
      fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true })
    }
  } catch {
    /* nunca quebra o site por causa de analytics */
  }
}

export function track(type, meta) {
  const path = location.pathname + location.search
  enviar({ type, path, ref: document.referrer, ...(meta ? { meta } : {}) })
}

export function trackLead(lead) {
  enviar({ type: 'lead', path: location.pathname + location.search, lead })
}

// dispara um evento padrão pro Pixel da Meta (se estiver carregado)
export function metaTrack(evento, params) {
  try {
    if (window.fbq) window.fbq('track', evento, params)
  } catch {
    /* sem pixel, ignora */
  }
}

// pageview + heartbeat de presença; devolve função de limpeza
export function startHeartbeat() {
  track('pageview')
  const ping = () => enviar({ type: 'ping', path: location.pathname + location.search })
  const id = setInterval(ping, 25000)
  const onVis = () => { if (!document.hidden) ping() }
  document.addEventListener('visibilitychange', onVis)
  return () => {
    clearInterval(id)
    document.removeEventListener('visibilitychange', onVis)
  }
}
