import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTarefaById, updateTarefa, getUsuarios } from '../services/api';

const EditarTarefa = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    status_tarefa: '',
    usuario_id: '',
    titulo: '',
    descricao: '',
    prazo: ''
  });

  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    const fetchTarefa = async () => {
      try {
        const response = await getTarefaById(id);
        const tarefa = response.data[0];

        // Ajusta o campo prazo para o formato aceito pelo input datetime-local
        const prazoFormatado = tarefa.prazo
          ? new Date(tarefa.prazo).toISOString().slice(0, 16)
          : '';

        setForm({ ...tarefa, prazo: prazoFormatado });
      } catch (error) {
        console.error('Erro ao buscar tarefa:', error);
      }
    };

    const fetchUsuarios = async () => {
      try {
        const response = await getUsuarios();
        setUsuarios(response.data);
      } catch (error) {
        console.error('Erro ao buscar usuários:', error);
      }
    };

    fetchTarefa();
    fetchUsuarios();
  }, [id]);

  const formatDateToMySQL = (dateString) => {
    const date = new Date(dateString);
    const offset = date.getTimezoneOffset();
    const localDate = new Date(date.getTime() - offset * 60000);
    return localDate.toISOString().slice(0, 19).replace('T', ' ');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const tarefaAtualizada = {
      ...form,
      prazo: formatDateToMySQL(form.prazo)
    };

    try {
      await updateTarefa(id, tarefaAtualizada);
      navigate('/');
    } catch (error) {
      console.error('Erro ao atualizar tarefa:', error);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Editar Tarefa</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '400px' }}>
        <label>
          Título:
          <input
            type="text"
            name="titulo"
            value={form.titulo}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Descrição:
          <input
            type="text"
            name="descricao"
            value={form.descricao}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Status:
          <select name="status_tarefa" value={form.status_tarefa} onChange={handleChange} required>
            <option value="pendente">Pendente</option>
            <option value="em_progresso">Em Progresso</option>
            <option value="concluido">Concluído</option>
          </select>
        </label>

        <label>
          Responsável:
          <select name="usuario_id" value={form.usuario_id} onChange={handleChange} required>
            <option value="">Selecione o responsável</option>
            {usuarios.map(usuario => (
              <option key={usuario.id} value={usuario.id}>
                {usuario.nome}
              </option>
            ))}
          </select>
        </label>

        <label>
          Prazo:
          <input
            type="datetime-local"
            name="prazo"
            value={form.prazo}
            onChange={handleChange}
            required
          />
        </label>

        <button type="submit">Atualizar</button>
      </form>
    </div>
  );
};

export default EditarTarefa;
