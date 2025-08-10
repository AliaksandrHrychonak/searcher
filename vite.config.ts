import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Простая конфигурация: билдим popup (index.html) и копируем manifest в dist вручную на этапе публикации,
// либо держим manifest.json в корне — Vite скопирует его, если сослаться из publicDir.
export default defineConfig({
    plugins: [react()],
    build: {
        outDir: 'dist',
        emptyOutDir: true
    },
    publicDir: 'public'
});