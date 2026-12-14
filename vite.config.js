import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Pirtûkxaneyên mezin di pelên cuda de: dema kodê malperê diguhere,
        // gerok van pelan ji bîra xwe bi kar tîne û ji nû ve danaxe.
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (id.includes('@supabase') || id.includes('iceberg-js')) return 'supabase';
          if (id.includes('react-dom') || id.includes('/react/') || id.includes('scheduler')) return 'react';
          if (id.includes('lucide-react')) return 'icons';
          return undefined;
        }
      }
    }
  }
})
