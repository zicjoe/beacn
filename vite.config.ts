import { defineConfig, loadEnv, type ProxyOptions } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const bagsApiKey = (env.BAGS_API_KEY || env.VITE_BAGS_API_KEY || '').trim();

  const bagsProxy: Record<string, ProxyOptions> | undefined = bagsApiKey
    ? {
        '/api/bags': {
          target: 'https://public-api-v2.bags.fm',
          changeOrigin: true,
          secure: true,
          rewrite: (requestPath) => requestPath.replace(/^\/api\/bags/, '/api/v1'),
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq) => {
              proxyReq.setHeader('x-api-key', bagsApiKey);
            });
          },
        },
      }
    : undefined;

  return {
    plugins: [
      // The React and Tailwind plugins are both required for Make, even if
      // Tailwind is not being actively used – do not remove them
      react(),
      tailwindcss(),
    ],
    resolve: {
      alias: {
        // Alias @ to the src directory
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: bagsProxy ? { proxy: bagsProxy } : undefined,
    preview: bagsProxy ? { proxy: bagsProxy } : undefined,

    // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
    assetsInclude: ['**/*.svg', '**/*.csv'],
  };
})
