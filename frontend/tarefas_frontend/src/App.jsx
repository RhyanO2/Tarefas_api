import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import GerenciamentoTarefas from './pages/GerenciamentoTarefas';
import CadastrarTarefa from './pages/CadastrarTarefa';
import CadastrarUsuario from './pages/CadastrarUsuario';
import EditarTarefa from './pages/EditarTarefa';
import EditarUsuario from './pages/EditarUsuario';
import Header from './components/Header';
import './App.css';

function App(){
  return(
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<GerenciamentoTarefas />} />
        <Route path="/cadastrar-tarefa" element={<CadastrarTarefa />} />
        <Route path="/editar-tarefa/:id" element={<EditarTarefa />} />
        <Route path="/cadastrar-usuario" element={<CadastrarUsuario />} />
        <Route path="/editar-tarefa" element={<EditarUsuario />} />
      </Routes>
    </Router>
  );
}

export default App;







