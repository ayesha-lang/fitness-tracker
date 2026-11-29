import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// host: true => phone se http://<PC-IP>:5173 khul sakta hai
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, host: true },
  preview: { port: 5173, host: true },
});
