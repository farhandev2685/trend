import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Load environment variables
  const env = loadEnv(mode, process.cwd(), '');
  
  return {
    plugins: [react(), tailwindcss()],
    server: {
      proxy: {
        '/api': {
          target: 'https://blogist.mediagist.net',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, '/api/v2')
        }
      }
    },
    build: {
      // Production build optimizations
      rollupOptions: {
        output: {
          manualChunks: {
            // Split vendor chunks for better caching
            vendor: ['react', 'react-dom'],
            redux: ['@reduxjs/toolkit', 'react-redux'],
            router: ['react-router-dom']
          }
        }
      },
      // Generate source maps for debugging
      sourcemap: mode === 'staging'
    }
  };
})
