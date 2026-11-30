import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const port = Number(env.PORT) || 3000;

  return {
    server: {
      open: true,
      host: '127.0.0.1',
      port,
      strictPort: true,
    },
  };
});
