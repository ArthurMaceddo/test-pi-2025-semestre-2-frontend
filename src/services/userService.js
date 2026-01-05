import api from './api';

export const registerUser = async (data) => {
  // O backend espera: { name, email, password }
  // A rota baseada no seu user.routes.ts é POST /users
  const response = await api.post('/users', data);
  return response.data;
};