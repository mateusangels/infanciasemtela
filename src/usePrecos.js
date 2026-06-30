import { useEffect, useState } from 'react'

// Busca os preços do servidor (api/precos.php) uma vez e guarda em cache.
// Se o servidor não responder (ex: dev sem PHP), retorna {} e o site usa
// os valores padrão embutidos no config.js.
let cache = null

export function usePrecos() {
  const [precos, setPrecos] = useState(cache || {})
  useEffect(() => {
    if (cache) return
    fetch('/api/precos.php')
      .then((r) => r.json())
      .then((d) => {
        cache = d || {}
        setPrecos(cache)
      })
      .catch(() => {})
  }, [])
  return precos
}
