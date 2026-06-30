import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { config } from './config'
import { startHeartbeat } from './tracker'
import { usePrecos } from './usePrecos'

// Injeta Meta Pixel (ID vindo do servidor) + Google Analytics.
export default function Tracking() {
  const loc = useLocation()
  const precos = usePrecos()
  const pixelId = precos.pixel || config.pixelMeta || ''

  // Analytics próprio: pageview + presença ao vivo (não rastreia o /admin)
  useEffect(() => {
    if (loc.pathname.startsWith('/admin')) return
    return startHeartbeat()
  }, [loc.pathname])

  // ---- Meta Pixel: carrega e inicializa quando o ID estiver disponível ----
  useEffect(() => {
    if (!pixelId || window.fbq) return
    /* eslint-disable */
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments)
      }
      if (!f._fbq) f._fbq = n
      n.push = n
      n.loaded = !0
      n.version = '2.0'
      n.queue = []
      t = b.createElement(e)
      t.async = !0
      t.src = v
      s = b.getElementsByTagName(e)[0]
      s.parentNode.insertBefore(t, s)
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js')
    /* eslint-enable */
    window.fbq('init', pixelId)
  }, [pixelId])

  // PageView do Pixel a cada rota (SPA) — depois que o pixel estiver pronto
  useEffect(() => {
    if (pixelId && window.fbq) window.fbq('track', 'PageView')
  }, [loc.pathname, pixelId])

  // ---- Google Analytics (GA4) ----
  useEffect(() => {
    if (!config.gtagId) return
    const s = document.createElement('script')
    s.async = true
    s.src = `https://www.googletagmanager.com/gtag/js?id=${config.gtagId}`
    document.head.appendChild(s)
    window.dataLayer = window.dataLayer || []
    function gtag() {
      window.dataLayer.push(arguments)
    }
    window.gtag = gtag
    gtag('js', new Date())
    gtag('config', config.gtagId)
  }, [])

  return null
}
