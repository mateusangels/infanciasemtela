import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base: '/' -> site publicado na RAIZ do domínio (public_html).
// Necessário para que rotas diretas (/checkout, /admin, /obrigado)
// carreguem os assets corretamente ao atualizar/abrir o link direto.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
