import api from './api';

// 1. LISTAR: No seu backend está no PLURAL (/clients)
export const getClients = async () => {
  const response = await api.get('/clients');
  return response.data;
};

// 2. CRIAR: No seu backend está no SINGULAR (/client) <--- AQUI ESTAVA O ERRO
export const createClient = async (data) => {
  const response = await api.post('/client', data);
  return response.data;
};

// 3. DELETAR: No seu backend está no SINGULAR (/client/:id)
export const deleteClient = async (id) => {
  const response = await api.delete(`/client/${id}`);
  return response.data;
};