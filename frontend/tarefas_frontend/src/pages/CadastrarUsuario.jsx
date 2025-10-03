import React, { useState } from 'react';
import { createUsuario } from '../services/api';

const CadastrarUsuario = () => {
  const [form, setForm] = useState({
    nome: '',
    email: '',
    senha:''
  });

  const [error, setError] = useState(''); // Estado para armazenar mensagens de erro

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validação dos campos
    if (!form.nome || !form.email || !form.senha) {
      setError('Por favor, preencha todos os campos.'); // Mensagem de erro se algum campo estiver vazio
      return; // Interrompe o envio do formulário
    }

    try {
      await createUsuario(form);
      window.location.href = '/';
    } catch (err) {
      setError('Erro ao cadastrar colaborador. Tente novamente.'); // Mensagem de erro em caso de falha na criação
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(''); // Limpa a mensagem de erro ao digitar
  };

  return (
    <div>
      <h1>Cadastrar Colaborador</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>} {/* Exibe a mensagem de erro se houver */}
      <form onSubmit={handleSubmit}>
        <label>Nome:</label>
        <input type="text" name="nome" onChange={handleChange} value={form.nome} />

        <label>Email:</label>
        <input type="text" name="email" onChange={handleChange} value={form.email} />

        <label>Senha:</label>
        <input type="password" name="senha" onChange={handleChange} value={form.senha} />

        <button type="submit">Cadastrar</button>
      </form>
    </div>
  );
};

export default CadastrarUsuario;