import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  // Environment variables configuration
  define: {
    __APP_ENV__: JSON.stringify(process.env.NODE_ENV),
  },
});