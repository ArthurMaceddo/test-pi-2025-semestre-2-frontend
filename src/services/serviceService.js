import api from './api';

export const getServices = () => api.get('/services');
export const createService = (data) => api.post('/service', data);
export const deleteService = (id) => api.delete(`/service/${id}`);