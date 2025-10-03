import React, { useState, useEffect } from 'react';
import { getTarefasWithUsuario, deleteTarefa, updateTarefa } from '../services/api';
import TarefaCard from '../components/TarefaCard';
import ConfirmationModal from '../components/ConfirmationModal';

const GerenciamentoTarefas = () => {
  const [tarefas, setTarefas] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [tarefaToDelete, setTarefaToDelete] = useState(null);

  useEffect(() => {
    fetchTarefas();
  }, []);

  const fetchTarefas = async () => {
    try {
      const response = await getTarefasWithUsuario();
      setTarefas(response.data);
    } catch (error) {
      console.error('Erro ao buscar chamados:', error);
    }
  };

  const confirmDelete = (id) => {
    setTarefaToDelete(id);
    setShowModal(true);
  };

  const handleDelete = async () => {
    try {
      await deleteTarefa(tarefaToDelete);
      fetchTarefas();
      setShowModal(false);
      setTarefaToDelete(null);
    } catch (error) {
      console.error('Erro ao deletar chamado:', error);
    }
  };

  
  const formatDateToMySQL = (dateString) => {
    const date = new Date(dateString);
    const offset = date.getTimezoneOffset();
    const localDate = new Date(date.getTime() - offset * 60000);
    return localDate.toISOString().slice(0, 19).replace('T', ' ');
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const tarefaOriginal = tarefas.find(c => c.id === id);

      await updateTarefa(id, {
        status_tarefa: newStatus,
        usuario_id: tarefaOriginal.usuario_id,
        titulo: tarefaOriginal.titulo,
        descricao: tarefaOriginal.descricao,
        prazo: formatDateToMySQL(tarefaOriginal.prazo) 
      });

      fetchTarefas();
    } catch (error) {
      console.error('Erro ao atualizar status:', error);
    }
  };

  const handleEdit = (id) => {
    window.location.href = `/editar-tarefa/${id}`;
  };

  return (
    <div className="kanban">
      <ConfirmationModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={handleDelete}
        message="Tem certeza que deseja excluir este chamado?"
      />

      <div className="column">
        <h2>Em Aberto</h2>
        {tarefas.filter(c => c.status_tarefa === 'pendente').map(tarefa => (
          <TarefaCard
            key={tarefa.id}
            tarefa={tarefa}
            onDelete={() => confirmDelete(tarefa.id)}
            onEdit={handleEdit}
            onChangeStatus={handleStatusChange}
          />
        ))}
      </div>

      <div className="column">
        <h2>Em Andamento</h2>
        {tarefas.filter(c => c.status_tarefa === 'em_progresso').map(tarefa => (
          <TarefaCard
            key={tarefa.id}
            tarefa={tarefa}
            onDelete={() => confirmDelete(tarefa.id)}
            onEdit={handleEdit}
            onChangeStatus={handleStatusChange}
          />
        ))}
      </div>

      <div className="column">
        <h2>Concluído</h2>
        {tarefas.filter(c => c.status_tarefa === 'concluido').map(tarefa => (
          <TarefaCard
            key={tarefa.id}
            tarefa={tarefa}
            onDelete={() => confirmDelete(tarefa.id)}
            onEdit={handleEdit}
            onChangeStatus={handleStatusChange}
          />
        ))}
      </div>
    </div>
  );
};

export default GerenciamentoTarefas;
