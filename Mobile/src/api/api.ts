import axios from 'axios';
import { aluno } from '@/types/index'; 

const API_BASE_URL = 'https://proweb.leoproti.com.br/';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Buscar aluno por ID
export async function fetchStudentDetails(id: number | string): Promise<aluno> {
  try {
    const response = await api.get<aluno>(`alunos/${id}`);
    return response.data;
  } catch (error) {
    console.error("Erro na API ao buscar detalhes:", error);
    throw new Error('Falha ao buscar detalhes do aluno no servidor.');
  }
}

// Listar alunos
export async function fetchStudents(): Promise<aluno[]> {
  try {
    const response = await api.get<aluno[]>('alunos');
    return response.data;
  } catch (error) {
    console.error("Erro na API ao buscar lista:", error);
    throw new Error('Falha ao buscar a lista de alunos no servidor.');
  }
}

export default api;
