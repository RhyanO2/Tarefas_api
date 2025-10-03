import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header>
      <nav>
        <ul>
          <li><Link to="/">Gerenciamento de Tarefas</Link></li>
          <li><Link to="/cadastrar-tarefa">Cadastrar Tarefa</Link></li>
          <li><Link to="/cadastrar-usuario">Cadastrar Usuário</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;