import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/api';

function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await api.get('alunos'); 
        setStudents(response.data);
        setError(null);
      } catch (err) {
        console.error("Erro ao buscar alunos:", err);
        setError("Não foi possível carregar a lista de alunos. Verifique a API.");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Carregando alunos...</span>
        </div>
        <h1 className="ms-3">Carregando alunos...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger" role="alert">
          <h4 className="alert-heading">Erro!</h4>
          <p>{error}</p>
          <hr />
          <p className="mb-0">Por favor, tente novamente mais tarde.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h1 className="mb-4 text-center text-primary">Listagem de Alunos</h1>
      
      {students.length === 0 ? (
        <div className="alert alert-info text-center" role="alert">
          Nenhum aluno encontrado.
        </div>
      ) : (
        <ul className="list-group shadow-sm">
          {students.map(student => (
            <li 
              key={student.id} 
              className="list-group-item d-flex justify-content-between align-items-center list-group-item-action"
            >
              <span className="h5 mb-0 text-dark">{student.nome || `Aluno ID: ${student.id}`}</span>
              <Link 
                to={`/alunos/${student.id}`} 
                className="btn btn-outline-primary btn-sm"
              >
                Detalhes
              </Link>
            </li>
          ))}
        </ul>
      )}
      
    </div>
  );
}

export default StudentList;