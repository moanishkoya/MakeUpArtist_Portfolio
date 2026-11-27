import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;

          if (id.includes('framer-motion')) {
            return 'motion-vendor';
          }
          if (id.includes('gsap') || id.includes('lenis')) {
            return 'scroll-vendor';
          }
          if (id.includes('react-hook-form') || id.includes('lucide-react')) {
            return 'form-vendor';
          }
        },
      },
    },
  },
});