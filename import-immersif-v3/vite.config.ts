import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' : le site fonctionne à la racine d’un domaine comme dans un sous-dossier
// (GitHub Pages, Netlify, hébergement de l’IUT…). Le routage utilise le « # » (HashRouter).
export default defineConfig({
  base: './',
  plugins: [react()],
})
