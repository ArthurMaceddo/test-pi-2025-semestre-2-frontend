import api from './api';

// Orçamentos
export const getBudgets = () => api.get('/budgets');
export const getBudgetById = (id) => api.get(`/budget/${id}`);
// Importante: Seu backend exige createdById. Vamos passar fixo ou dinâmico.
export const createBudget = (data) => api.post('/budget', data);
export const updateBudgetStatus = (id, status) => api.patch(`/budget/${id}`, { status });
export const deleteBudget = (id) => api.delete(`/budget/${id}`);

// Itens (Rotas aninhadas conforme budget.routes.ts)
export const getItemsByBudget = (budgetId) => api.get(`/${budgetId}/items`);
export const addItemToBudget = (budgetId, data) => api.post(`/${budgetId}/items`, data);
export const deleteItem = (itemId) => api.delete(`/items/${itemId}`);