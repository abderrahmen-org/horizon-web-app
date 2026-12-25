import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// While you develop, Vite passes API and live feed calls on to the Horizon that Docker Compose runs.
const horizon = process.env.HORIZON_URL ?? 'http://localhost:8080';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': horizon,
      '/socket.io': { target: horizon, ws: true },
    },
  },
});
