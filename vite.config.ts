import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Replace '/Shakthipriya-Portfolio/' with your GitHub repository name if deploying to GitHub Pages,
// or set VITE_BASE_PATH in CI / environment variables.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: process.env.VITE_BASE_PATH || '/',
});
