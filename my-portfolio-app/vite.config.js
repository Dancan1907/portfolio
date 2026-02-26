/*import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
});*/
{/* Force Vite to deduplicate React (quickest & most effective fix in 2025/2026 Vite projects)
Create or edit vite.config.js (or vite.config.ts) in your project root:*/ }

// vite.config.js{ the googled one}
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],

  resolve: {
    // This is the key line that fixes duplicate React in most cases
    dedupe: ['react', 'react-dom', 'react-router-dom'],
  },
}) 