import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8080',
});

//Tarefas
export const getTarefas = () => api.get('/tarefas');
export const getTarefaById = (id) => api.get(`/tarefas/${id}`);
export const createTarefa = (data) => api.post('/tarefas/insert', data);
export const updateTarefa = (id, data) => api.put(`/tarefas/insert/${id}`, data);
export const deleteTarefa = (id) => api.delete(`/tarefas/del/${id}`);

//Rota que busca todas as tarefas com o nome dos usuários
export const getTarefasWithUsuario = () => api.get('/tarefas/usuario/');

//Usuários
export const getUsuarios = () => api.get('/usuarios');
export const getUsuarioById = (id) => api.get(`/usuarios/${id}`);
export const createUsuario = (data) => api.post('/usuarios/insert', data);
export const updateUsuario = (id, data) => api.put(`/usuarios/insert/${id}`, data);
export const deleteUsuario = (id) => api.delete(`/usuarios/del/${id}`);