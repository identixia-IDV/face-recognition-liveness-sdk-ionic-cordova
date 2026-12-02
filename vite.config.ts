import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Cordova loads assets from www/ (see config.xml <content src="index.html"/>).
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'cordova-script-order',
      transformIndexHtml(html) {
        // Vite injects the module bundle into <head>; ensure cordova.js precedes it.
        const withoutCordova = html.replace(
          /\s*<script src="cordova\.js"><\/script>\s*/g,
          '\n',
        );
        return withoutCordova.replace(
          /(<head[^>]*>)/i,
          '$1\n    <script src="cordova.js"></script>',
        );
      },
    },
  ],
  base: './',
  build: {
    outDir: 'www',
    emptyOutDir: true,
  },
});
