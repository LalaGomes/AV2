import { Routes, Route } from 'react-router-dom';
// Importe os componentes das páginas que você irá criar
import StudentList from './pages/StudentList';
import StudentDetails from './pages/StudentDetails';
// Opcional: Um componente de navegação global (Navbar)
// import Navigation from './components/Navigation'; 

function App() {
  return (
    <>
      {/* Opcional: Barra de Navegação */}
      {/* <Navigation /> */}
      
      <Routes>
        {/* Rota 1: Página inicial com listagem de alunos [cite: 23] */}
        <Route path="/" element={<StudentList />} />
        
        {/* Rota 2: Página de detalhes do aluno [cite: 24]
            Usa o parâmetro dinâmico ':id' para saber qual aluno carregar. */}
        <Route path="/alunos/:id" element={<StudentDetails />} />

        {/* Rota de fallback para 404 (opcional) */}
        <Route path="*" element={<h1>404: Página não encontrada</h1>} />
      </Routes>
    </>
  );
}

export default App;