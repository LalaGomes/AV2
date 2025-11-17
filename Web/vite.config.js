import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // -----------------------------------------------------------------
  // ADICIONE A CONFIGURAÇÃO DO TESTE AQUI
  // -----------------------------------------------------------------
  test: {
    // Define o ambiente de teste como 'jsdom' (necessário para React/DOM)
    environment: 'jsdom',
    // Aponta para o arquivo que carrega os matchers do jest-dom
    setupFiles: './src/setupTests.js', 
    // Garante que o Vitest possa encontrar os mocks para o Axios
    dir: './src',
  },
});