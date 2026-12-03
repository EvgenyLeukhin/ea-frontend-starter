import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import checker from 'vite-plugin-checker';
import svgr from 'vite-plugin-svgr';

const SRC_DIR = fileURLToPath(new URL('./src', import.meta.url));

const FLOW_PROPTYPES_DIRECTIVE =
  /['"]no babel-plugin-flow-react-proptypes['"];?/g;

function stripFlowProptypesDirective(): Plugin {
  return {
    name: 'strip-flow-proptypes-directive',
    transform(code, id) {
      if (
        !id.includes('react-virtualized') ||
        !FLOW_PROPTYPES_DIRECTIVE.test(code)
      ) {
        return null;
      }

      FLOW_PROPTYPES_DIRECTIVE.lastIndex = 0;
      return code.replace(FLOW_PROPTYPES_DIRECTIVE, '');
    },
  };
}

export default defineConfig({
  plugins: [
    stripFlowProptypesDirective(),
    react(),
    svgr(),
    // Vite не проверяет типы. Без этого оверлей есть только у синтаксических ошибок.
    checker({
      overlay: { initialIsOpen: 'error' },
      // yarn build уже запускает tsc --noEmit до сборки.
      enableBuild: false,
      typescript: true,
    }),
  ],
  envPrefix: ['VITE_', 'REACT_APP_', 'BACKEND_', 'API_TOKEN_'],
  css: {
    preprocessorOptions: {
      scss: {
        loadPaths: [SRC_DIR],
      },
    },
  },
  resolve: {
    tsconfigPaths: true,
    alias: {
      assets: fileURLToPath(new URL('./src/assets', import.meta.url)),
    },
  },
  server: {
    port: 3000,
    strictPort: true,
    open: true,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // Единый вход без dynamic import(): собранный JS около 2.6 МБ, порог Vite — 500 КБ.
    chunkSizeWarningLimit: 2700,
  },
  optimizeDeps: {
    include: ['react-virtualized'],
  },
});
