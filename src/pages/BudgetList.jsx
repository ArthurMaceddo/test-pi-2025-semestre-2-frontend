import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getBudgets, createBudget, deleteBudget } from '../services/budgetService';
import { getClients } from '../services/clientService';

function BudgetList() {
  const [budgets, setBudgets] = useState([]);
  const [clients, setClients] = useState([]);
  const [newBudget, setNewBudget] = useState({ title: '', clientId: '' });

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    const [bRes, cRes] = await Promise.all([getBudgets(), getClients()]);
    setBudgets(bRes.data);
    setClients(cRes.data);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      // OBS: createdById é obrigatório no seu schema.
      // Como não temos login, estou colocando ID 1 fixo (verifique se o User ID 1 existe no banco)
      await createBudget({
        title: newBudget.title,
        clientId: Number(newBudget.clientId),
        createdById: 1, 
        validUntil: new Date(new Date().setDate(new Date().getDate() + 15)) // +15 dias
      });
      setNewBudget({ title: '', clientId: '' });
      loadData();
    } catch (error) { alert('Erro: Verifique se existe um Usuário com ID 1 no banco.'); }
  };

  const handleDelete = async (id) => {
    if(confirm("Excluir orçamento?")) {
      await deleteBudget(id);
      loadData();
    }
  };

  return (
    <div className="container">
      <h2>Orçamentos</h2>
      <form onSubmit={handleCreate} className="form-row">
        <input placeholder="Título do Orçamento" value={newBudget.title} onChange={e => setNewBudget({...newBudget, title: e.target.value})} required />
        <select value={newBudget.clientId} onChange={e => setNewBudget({...newBudget, clientId: e.target.value})} required>
          <option value="">Selecione o Cliente</option>
          {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <button type="submit">Criar Novo</button>
      </form>

      <div className="grid">
        {budgets.map(b => (
          <div key={b.id} className="card">
            <h3>{b.title}</h3>
            <p>Status: <b>{b.status}</b></p>
            <p>Total: <b>R$ {b.totalAmount.toFixed(2)}</b></p>
            <div className="actions">
              <Link to={`/budgets/${b.id}`}><button>Gerenciar Itens</button></Link>
              <button onClick={() => handleDelete(b.id)} className="btn-delete">Remover</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BudgetList;