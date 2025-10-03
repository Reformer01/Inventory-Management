import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  
  return {
    plugins: [react()],
    optimizeDeps: {
      exclude: ['lucide-react'],
    },
    define: {
      'process.env.SENTRY_DSN': JSON.stringify(env.VITE_SENTRY_DSN),
      'process.env.NODE_ENV': JSON.stringify(mode),
    },
  };
});
