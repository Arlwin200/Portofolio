import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative base agar siap di-deploy ke GitHub Pages maupun Vercel/Netlify
  base: './',
});
