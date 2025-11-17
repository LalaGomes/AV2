import { vi } from 'vitest';

// Simula a instância do Axios para controlar o que ele retorna
const mockApi = {
  get: vi.fn(),
  // Adicione outros métodos se forem usados (post, put, etc.)
};

export default mockApi;