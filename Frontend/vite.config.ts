import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/Odoo_hackathon/',  // repo name
  plugins: [react()],
})