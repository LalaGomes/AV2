import axios from 'axios';

// URL base da API de Alunos fornecida no PDF (Documentação Swagger)
// Se a API for a mesma usada na documentação do swagger, esta pode ser a base
const API_BASE_URL = 'https://proweb.leoproti.com.br/';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    // Exemplo de header, pode ser necessário ajustar dependendo da API
    'Content-Type': 'application/json',
  },
});

export default api;