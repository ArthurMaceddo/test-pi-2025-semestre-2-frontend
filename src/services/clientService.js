import api from './api';

export const getClients = () => api.get('/clients');
export const createClient = (data) => api.post('/client', data);
export const deleteClient = (id) => api.delete(`/client/${id}`);