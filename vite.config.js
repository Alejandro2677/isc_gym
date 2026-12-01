import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss()],
  // En GitHub Pages la web vive en https://<usuario>.github.io/isc_gym/
  base: command === 'build' ? '/isc_gym/' : '/',
  server: {
    port: 5180,       // puerto fijo para no chocar con otros proyectos (TPV, etc.)
    strictPort: true, // si está ocupado, avisa en vez de cambiar de puerto
    open: true,       // abre el navegador solo al hacer npm run dev
  },
}))
