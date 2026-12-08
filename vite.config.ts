import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  build: {
    target: 'es2020',
    rollupOptions: isSsrBuild
      ? undefined
      : {
          output: {
            manualChunks(id) {
              if (id.includes('node_modules')) {
                if (id.includes('react-router') || id.includes('/react/') || id.includes('/react-dom/')) {
                  return 'react-vendor';
                }
                if (id.includes('recharts') || id.includes('d3-')) {
                  return 'charts-vendor';
                }
                if (id.includes('react-markdown') || id.includes('remark-') || id.includes('unified') || id.includes('micromark') || id.includes('mdast')) {
                  return 'markdown-vendor';
                }
                if (id.includes('lucide-react') || id.includes('motion')) {
                  return 'ui-vendor';
                }
              }
              if (id.includes('blogData') || id.includes('additionalBlogPosts')) {
                return 'blog-data';
              }
            },
          },
        },
  },
  server: {
    headers: {
      'X-Robots-Tag': 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    },
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modify—file watching is disabled to prevent flickering during agent edits.
    hmr: process.env.DISABLE_HMR !== 'true',
  },
  preview: {
    headers: {
      'X-Robots-Tag': 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    },
  },
}));
