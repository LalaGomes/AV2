// Importa o que é necessário para testar
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
// import '@testing-library/jest-dom';

import StudentList from '../StudentList';
// Importa o mock da API que criamos
import api from '../../api/api'; 

// Habilita o mock do módulo api.js (importante!)
vi.mock('../../api/api');

// Dados simulados que a API deve retornar
const mockStudents = [
  { id: 1, nome: 'João Silva', matricula: 'M1001' },
  { id: 2, nome: 'Maria Souza', matricula: 'M1002' },
];

describe('StudentList', () => {
  it('deve exibir "Carregando" inicialmente e depois a lista de alunos', async () => {
    // 1. Define o retorno simulado para a chamada GET da API
    api.get.mockResolvedValue({ data: mockStudents });

    // 2. Renderiza o componente. Usa MemoryRouter para simular a navegação.
    render(
      <MemoryRouter>
        <StudentList />
      </MemoryRouter>
    );

    // 3. Verifica o estado inicial de carregamento
    expect(screen.getByText(/Carregando alunos.../i)).toBeInTheDocument();

    // 4. Aguarda até que os dados sejam carregados e a lista seja exibida
    await waitFor(() => {
        // Verifica se o título da página está presente
        expect(screen.getByText('Listagem de Alunos')).toBeInTheDocument();
        // Verifica se todos os alunos mockados estão na tela
        expect(screen.getByText('João Silva')).toBeInTheDocument();
        expect(screen.getByText('Maria Souza')).toBeInTheDocument();
        // Verifica se a chamada à API foi feita corretamente
        expect(api.get).toHaveBeenCalledWith('api/Alunos');
    });

  });

  it('deve exibir mensagem de erro se a API falhar', async () => {
    // 1. Define o retorno simulado para falha (rejeição) na chamada GET
    api.get.mockRejectedValue(new Error("Network Error"));

    // 2. Renderiza o componente
    render(
      <MemoryRouter>
        <StudentList />
      </MemoryRouter>
    );

    // 3. Aguarda o tratamento do erro
    await waitFor(() => {
        // Verifica se a mensagem de erro está na tela
        expect(screen.getByText(/Não foi possível carregar a lista de alunos/i)).toBeInTheDocument();
    });
  });
});