import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/api';

function StudentDetails() {
  const { id } = useParams(); 
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStudentDetails = async () => {
      try {
        const response = await api.get(`alunos/${id}`);
        setStudent(response.data);
        setError(null);
      } catch (err) {
        console.error(`Erro ao buscar aluno ID ${id}:`, err);
        setError(`Não foi possível carregar os detalhes do aluno ID ${id}.`);
      } finally {
        setLoading(false);
      }
    }

    fetchStudentDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Carregando detalhes...</span>
        </div>
        <h1 className="ms-3">Carregando detalhes do aluno...</h1>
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
          <Link to="/" className="btn btn-outline-secondary mt-3">Voltar à Lista</Link>
        </div>
      </div>
    );
  }

  if (!student) {
    return (
        <div className="container mt-5 text-center">
            <div className="alert alert-warning" role="alert">
                <h4 className="alert-heading">Aluno não encontrado!</h4>
                <p>O aluno com o ID {id} não pôde ser carregado.</p>
            </div>
            <Link to="/" className="btn btn-primary mt-3">Voltar à Lista</Link>
        </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <Link to="/" className="btn btn-outline-secondary">
          ← Voltar à Listagem
        </Link>
        <h1 className="text-primary mb-0">Detalhes do Aluno</h1>
      </div>
      
      <div className="card shadow-lg p-4">
        <div className="card-body">
          <h3 className="card-title text-center mb-4">{student.nome || `Aluno ID: ${student.id}`}</h3>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              <strong>ID:</strong> {student.id}
            </li>
            <li className="list-group-item">
              <strong>Matrícula:</strong> {student.matricula || 'N/A'} 
            </li>
            <li className="list-group-item">
              <strong>Email:</strong> {student.email || 'N/A'}
            </li>
          </ul>
        </div>
      </div>

    </div>
  );
}

export default StudentDetails;