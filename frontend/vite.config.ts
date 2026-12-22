import react from '@vitejs/plugin-react'
import {defineConfig} from 'vite'

export default defineConfig({
    server: {
        proxy: {
            '/api': {
                target: 'http://localhost:5000',
                changeOrigin: true,
            },
        },
    },
    build: {
        outDir: "../src/WebGameTask.Api/wwwroot",
        emptyOutDir: true,
    },
    devtools: {
        apply: 'serve',
    },
    plugins: [react()],
})
