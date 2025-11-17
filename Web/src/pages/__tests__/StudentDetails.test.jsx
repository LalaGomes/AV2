import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
// import '@testing-library/jest-dom';

import StudentDetails from '../StudentDetails';
import api from '../../api/api';

vi.mock('../../api/api');

const mockStudent = { 
    id: 99, 
    nome: 'Aluno Teste', 
    matricula: 'T9999', 
    email: 'teste@exemplo.com' 
};

describe('StudentDetails', () => {
  it('deve carregar e exibir os detalhes de um aluno com base no ID da URL', async () => {
    // 1. Define o retorno simulado para a chamada GET do aluno específico
    api.get.mockResolvedValue({ data: mockStudent });
    
    // URL que será simulada (para que o useParams funcione)
    const mockId = 99; 
    const initialEntries = [`/alunos/${mockId}`];

    // 2. Renderiza o componente usando Routes para simular a URL com o parâmetro
    render(
      <MemoryRouter initialEntries={initialEntries}>
        <Routes>
          {/* A rota precisa ser definida para que o useParams capture o ID */}
          <Route path="/alunos/:id" element={<StudentDetails />} />
        </Routes>
      </MemoryRouter>
    );

    // 3. Verifica o estado inicial de carregamento
    expect(screen.getByText(/Carregando detalhes do aluno.../i)).toBeInTheDocument();

    // 4. Aguarda o carregamento
    await waitFor(() => {
        // Verifica se a chamada à API foi feita com o ID correto
        expect(api.get).toHaveBeenCalledWith(`api/Alunos/${mockId}`);
        // Verifica se o nome do aluno está na tela
        expect(screen.getByText(`Detalhes do Aluno: ${mockStudent.nome}`)).toBeInTheDocument();
        // Verifica se um detalhe específico está na tela
        expect(screen.getByText(/T9999/i)).toBeInTheDocument();
        expect(screen.getByText(/teste@exemplo.com/i)).toBeInTheDocument();
    });

  });

  it('deve exibir mensagem de erro se a API falhar ao buscar detalhes', async () => {
    // 1. Define o mock para rejeitar a promessa
    api.get.mockRejectedValue(new Error("404 Not Found"));
    
    const initialEntries = [`/alunos/100`];

    // 2. Renderiza o componente
    render(
      <MemoryRouter initialEntries={initialEntries}>
        <Routes>
          <Route path="/alunos/:id" element={<StudentDetails />} />
        </Routes>
      </MemoryRouter>
    );

    // 3. Aguarda o tratamento do erro
    await waitFor(() => {
        // Verifica se a mensagem de erro está na tela
        expect(screen.getByText(/Não foi possível carregar os detalhes do aluno/i)).toBeInTheDocument();
    });
  });
});