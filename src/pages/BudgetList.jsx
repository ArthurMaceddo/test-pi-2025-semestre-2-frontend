import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { getBudgets, createBudget, deleteBudget } from '../services/budgetService';
import { getClients } from '../services/clientService';

export default function BudgetList() {
  const { user } = useAuth();

  const [budgets, setBudgets] = useState([]);
  const [clients, setClients] = useState([]); 
  
  const [newBudgetTitle, setNewBudgetTitle] = useState('');
  const [selectedClientId, setSelectedClientId] = useState('');
  const [validUntil, setValidUntil] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [budgetsData, clientsData] = await Promise.all([
        getBudgets(),
        getClients()
      ]);

      const safeBudgets = (budgetsData.data || budgetsData || []);
      const safeClients = (clientsData.data || clientsData || []);

      setBudgets(Array.isArray(safeBudgets) ? safeBudgets : []);
      setClients(Array.isArray(safeClients) ? safeClients : []);

    } catch (error) {
      console.error("Erro ao carregar dados", error);
      setBudgets([]);
      setClients([]);
    }
  };

  const handleCreate = async () => {
    if (!selectedClientId) return alert("Selecione um cliente!");
    if (!newBudgetTitle) return alert("Digite um título!");
    if (!user || !user.id) return alert("Erro: Usuário não identificado. Faça login novamente.");

    try {
      await createBudget({
        title: newBudgetTitle,
        clientId: Number(selectedClientId),
        createdById: Number(user.id),
        validUntil: validUntil ? new Date(validUntil) : null
      });
      
      loadData(); 
      setNewBudgetTitle('');
      setSelectedClientId('');
      setValidUntil('');
      alert("Orçamento criado com sucesso!");
    } catch (error) {
      console.error(error);
      alert("Erro ao criar orçamento.");
    }
  };

  const handleDelete = async (id) => {
    if(!confirm("Tem certeza que deseja excluir este orçamento permanentemente?")) return;

    try {
      await deleteBudget(id);
      loadData(); 
    } catch (error) {
      alert("Erro ao excluir. Verifique se existem itens vinculados.");
    }
  };

  // Função auxiliar para achar o nome do cliente
  const getClientName = (budget) => {
    // 1. Tenta pegar direto (se o backend mandar)
    if (budget.client?.name) return budget.client.name;
    
    // 2. Se não, procura na lista de clientes usando o ID
    const found = clients.find(c => c.id === budget.clientId);
    return found ? found.name : 'Desconhecido';
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Orçamentos</h2>
        <span style={{color: '#666'}}>Total: {budgets?.length || 0}</span>
      </div>

      <div className="form-row">
        <input 
          placeholder="Título do Orçamento" 
          value={newBudgetTitle}
          onChange={e => setNewBudgetTitle(e.target.value)}
        />
        
        <select 
            value={selectedClientId} 
            onChange={e => setSelectedClientId(e.target.value)}
        >
            <option value="">Selecione o Cliente...</option>
            {clients?.map(client => (
                <option key={client.id} value={client.id}>
                    {client.name}
                </option>
            ))}
        </select>

        {/* --- ALTERAÇÃO AQUI: INPUT DE DATA COM PLACEHOLDER --- */}
        <input 
            placeholder="Data validade"
            // Se tiver valor, é 'date', se estiver vazio, é 'text' (para mostrar o placeholder)
            type={validUntil ? "date" : "text"} 
            
            // Quando clica, vira data para abrir o calendário
            onFocus={(e) => (e.target.type = "date")}
            
            // Quando sai, se não escolheu nada, volta a ser texto
            onBlur={(e) => {
                if (!validUntil) e.target.type = "text";
            }}
            
            value={validUntil}
            onChange={e => setValidUntil(e.target.value)}
        />
        {/* ----------------------------------------------------- */}
        
        <button onClick={handleCreate} className="btn-success">Criar Novo</button>
      </div>

      <div className="grid">
        {(!budgets || budgets.length === 0) && <p>Nenhum orçamento encontrado.</p>}

        {budgets?.map(b => (
             <div key={b.id} className="card">
                <h3>{b.title}</h3>
                
                <p>Cliente: <strong>{getClientName(b)}</strong></p>

                <p>Status: <span className={`status-${b.status}`}>{b.status}</span></p>
                <p>Total: R$ {b.totalAmount ? Number(b.totalAmount).toFixed(2) : '0.00'}</p>
                
                <div style={{marginTop: 15, display: 'flex', gap: 10, flexWrap: 'wrap'}}>
                    <Link to={`/budgets/${b.id}`}>
                        <button>Gerenciar Itens</button>
                    </Link>

                    <button 
                      onClick={() => handleDelete(b.id)} 
                      className="btn-delete"
                      style={{marginLeft: 'auto'}} 
                    >
                      Excluir
                    </button>
                </div>
             </div>
        ))}
      </div>
    </div>
  );
}