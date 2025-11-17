import React from 'react';
import ReactDOM from 'react-dom/client';
// Importa o BrowserRouter
import { BrowserRouter } from 'react-router-dom'; 
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Envolve o componente principal para habilitar as rotas */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);