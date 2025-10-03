import React, { useState, useEffect } from 'react';
import { createTarefa, getUsuarios } from '../services/api';

const CadastrarTarefa = () => {
  const [form, setForm] = useState({
    status_tarefa: 'pendente',
    usuario_id: '',
    titulo:'',
    prazo:''
  });
  
  const [usuarios, setUsuarios] = useState([]); // Estado para armazenar os colaboradores

  // useEffect para buscar os colaboradores ao carregar o componente
  useEffect(() => {
    const fetchUsuarios = async () => {
      try {
        const response = await getUsuarios(); // Busca todos os colaboradores
        setUsuarios(response.data); // Armazena no estado             
      } catch (error) {
        console.error('Erro ao buscar usuarios:', error);
      }
    };

    fetchUsuarios(); // Chama a função para buscar os colaboradores
  }, []);

  // Função para lidar com o envio do formulário
  const handleSubmit = async (e) => {
    e.preventDefault();
    await createTarefa(form);
    window.location.href = '/'; // Redireciona após o cadastro
  };

  // Função para lidar com a alteração dos campos do formulário
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <h1>Cadastrar Tarefa</h1>
      <form onSubmit={handleSubmit}>
        {/* Preenchimento do Título */}
        <label>Título: </label>
          <input type="text" name="titulo" onChange={handleChange} value={form.titulo}/>

        <label>Descrição: </label>
        <input type="text" name="descricao" onChange={handleChange} value={form.descricao}/>

        {/* Select para status do chamado */}
        <label>Status:</label>
        <select name="status_tarefa" value={form.status_tarefa} onChange={handleChange}>
          <option value="pendente">Pendente</option>
          <option value="em_progresso">Progresso</option>
          <option value="concluido">Concluído</option>
        </select>

        {/* Preenchimento do Título */}
        <label>Prazo: </label>
          <input type="date" name="prazo" onChange={handleChange} value={form.prazo}/>

        {/* Select para responsável pelo chamado */}
        <label>Responsável:</label>
        <select name="usuario_id" value={form.usuario_id} onChange={handleChange}>
          <option value="">Selecione o usuário</option>
          {usuarios.map(usuario => (
            <option key={usuario.id} value={usuario.id}>
              {usuario.nome}
            </option>
          ))}
        </select>        

        <button type="submit">Cadastrar</button>
      </form>
    </div>
  );
};

export default CadastrarTarefa;