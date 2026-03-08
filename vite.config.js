import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    build: {
        // Split vendor chunks for better caching
        rollupOptions: {
            output: {
                manualChunks: {
                    'react-vendor': ['react', 'react-dom', 'react-router-dom'],
                    'gsap-vendor': ['gsap'],
                    'lucide-vendor': ['lucide-react'],
                },
            },
        },
        // Increase chunk warning limit (GSAP is large)
        chunkSizeWarningLimit: 800,
    },
    // Optimize dev server
    server: {
        hmr: { overlay: true },
    },
    // Pre-bundle heavy deps to avoid re-analysis on every request
    optimizeDeps: {
        include: ['react', 'react-dom', 'react-router-dom', 'gsap', 'lucide-react'],
    },
})
