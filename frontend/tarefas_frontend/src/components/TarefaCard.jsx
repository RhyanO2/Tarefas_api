import React, { useState } from 'react';

const TarefaCard = ({ tarefa, onDelete, onEdit, onChangeStatus }) => {
  const [newStatus, setNewStatus] = useState(tarefa.status_tarefa); // Armazena o novo status selecionado

  // Função para alterar o status
  const handleStatusChange = (event) => {
    setNewStatus(event.target.value); // Atualiza o status conforme o select é alterado
  };

  // Função para confirmar a alteração de status
  const handleConfirmStatusChange = () => {
    onChangeStatus(tarefa.id, newStatus); // Só altera o status quando o botão for clicado
  };

  return (
    <div className="card">
      <p>Responsável: {tarefa.nome || 'Desconhecido'}</p> {/* Exibe o nome do colaborador diretamente da resposta */}
      <p>Responsável: {tarefa.nome || 'Desconhecido'}</p> {/* Exibe o nome do colaborador diretamente da resposta */}
      <p>Status atual: {tarefa.status_tarefa}</p>
      <p>Prazo: {new Date(tarefa.prazo).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      })}</p>

      {/* Select para alterar o status */}
      <select value={newStatus} onChange={handleStatusChange}>
        <option value="pendente">Pendente</option>
        <option value="em_progresso">Em Progresso</option>
        <option value="concluido">Concluído</option>
      </select>

      {/* Botão para confirmar a alteração de status */}
      <button onClick={handleConfirmStatusChange}>Alterar Status</button>

      {/* Botões para editar e excluir */}
      <button onClick={() => onEdit(tarefa.id)}>Editar</button>
      <button onClick={() => onDelete(tarefa.id)}>Excluir</button>
    </div>
  );
};

export default TarefaCard;