import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBudgetById, getItemsByBudget, addItemToBudget, deleteItem, updateBudgetStatus } from '../services/budgetService';
import { getServices } from '../services/serviceService';
import { getClients } from '../services/clientService';

export default function BudgetDetail() {
  const { id } = useParams();
  
  const [budget, setBudget] = useState(null);
  const [items, setItems] = useState([]);
  const [services, setServices] = useState([]);
  const [clients, setClients] = useState([]);
  
  const [form, setForm] = useState({
    serviceId: '',
    quantity: 1,
    unitPrice: 0 
  });

  const [selectedUnit, setSelectedUnit] = useState('');

  useEffect(() => {
    loadAll();
  }, [id]);

  const loadAll = async () => {
    try {
      const [bRes, iRes, sRes, cRes] = await Promise.all([
        getBudgetById(id),
        getItemsByBudget(id),
        getServices(),
        getClients()
      ]);
      
      setBudget(bRes.data || bRes);
      setItems(Array.isArray(iRes) ? iRes : iRes.data || []);
      setServices(Array.isArray(sRes) ? sRes : sRes.data || []);
      setClients(Array.isArray(cRes) ? cRes : cRes.data || []);
    } catch (e) { 
      console.error(e); 
    }
  };

  const getClientName = () => {
    if (!budget) return '...';
    if (budget.client?.name) return budget.client.name;
    const found = clients.find(c => c.id === budget.clientId);
    return found ? found.name : 'Desconhecido';
  };

  const getServiceInfo = (serviceId) => {
    return services.find(s => s.id === serviceId);
  };

  // --- NOVA FUNÇÃO AUXILIAR ---
  // Se o status for Aprovado ou Rejeitado, força voltar para DRAFT
  const checkAndRevertStatus = async () => {
    if (budget && (budget.status === 'APPROVED' || budget.status === 'REJECTED')) {
      try {
        await updateBudgetStatus(id, 'DRAFT');
        // Não precisamos fazer reload aqui pois o loadAll das funções principais fará isso
      } catch (error) {
        console.error("Erro ao reverter status para rascunho", error);
      }
    }
  };

  const handleServiceChange = (e) => {
    const sId = e.target.value;
    setForm({ ...form, serviceId: sId });

    const srv = services.find(s => s.id === Number(sId));
    
    if (srv) {
      setForm(prev => ({ ...prev, unitPrice: srv.unitPrice || 0 })); 
      setSelectedUnit(srv.unitOfMeasure || ''); 
    } else {
      setSelectedUnit('');
    }
  };

  const handleAddItem = async () => {
    if (!form.serviceId) return alert("Selecione um serviço!");
    
    try {
      // 1. VERIFICA SE PRECISA VOLTAR PARA DRAFT ANTES DE ADICIONAR
      await checkAndRevertStatus();

      await addItemToBudget(id, {
        serviceId: Number(form.serviceId),
        quantity: Number(form.quantity),
        unitPrice: Number(form.unitPrice),
      });
      
      setForm({ serviceId: '', quantity: 1, unitPrice: 0 });
      setSelectedUnit('');
      loadAll(); // Vai recarregar já com o status novo (se mudou) e o item novo
    } catch (error) { 
        alert('Erro ao adicionar item'); 
    }
  };

  const handleDeleteItem = async (itemId) => {
    if(!confirm("Remover este item?")) return;
    try {
      // 1. VERIFICA SE PRECISA VOLTAR PARA DRAFT ANTES DE REMOVER
      await checkAndRevertStatus();

      await deleteItem(itemId);
      loadAll(); 
    } catch (error) {
      alert("Não foi possível remover o item.");
    }
  };

  const handleStatusChange = async (newStatus) => {
    try {
      await updateBudgetStatus(id, newStatus);
      loadAll(); 
    } catch (error) { 
        alert('Erro ao atualizar status'); 
    }
  };

  if (!budget) return <div className="loading-screen">Carregando...</div>;

  const currentTotal = items.reduce((acc, item) => acc + (item.unitPrice * item.quantity), 0);

  return (
    <div className="container">
      <div className="header-detail">
        <div>
           <Link to="/" className="back-link">← Voltar</Link>
           <h1>{budget.title}</h1>
           
           <p>Cliente: <strong>{getClientName()}</strong></p>
           
           <p>Status: <span className={`status-${budget.status}`}>{budget.status}</span></p>
           <p>Validade: {budget.validUntil ? new Date(budget.validUntil).toLocaleDateString('pt-BR') : 'Indefinido'}</p>
        </div>
        <div className="total-box">
          R$ {currentTotal.toFixed(2)}
        </div>
      </div>

      <div className="status-actions">
        {budget.status === 'DRAFT' && <button onClick={() => handleStatusChange('SENT')} className="btn-success">Marcar Enviado</button>}
        {budget.status === 'SENT' && (
            <>
            <button onClick={() => handleStatusChange('APPROVED')} className="btn-success">Aprovar</button>
            <button onClick={() => handleStatusChange('REJECTED')} className="btn-danger">Rejeitar</button>
            </>
        )}
        {(budget.status === 'APPROVED' || budget.status === 'REJECTED') && (
             <span style={{ fontStyle: 'italic', color: '#777', padding: '10px', background: '#eee', borderRadius: '4px' }}>
                Orçamento Finalizado ({budget.status}) - Edite itens para reabrir
             </span>
        )}
      </div>

      <div className="content-row">
        <div className="card-form">
          <h3>Adicionar Item</h3>
            <label>Serviço</label>
            <select value={form.serviceId} onChange={handleServiceChange}>
              <option value="">Selecione...</option>
              {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            
            <label>
              Quantidade 
              {selectedUnit && <span style={{color: '#2980b9', marginLeft: '5px'}}>({selectedUnit})</span>}
            </label>
            
            <input 
                type="number" 
                min="1" 
                value={form.quantity} 
                onChange={e => setForm({...form, quantity: e.target.value})} 
            />
            
            <label>Preço Unit. (R$)</label>
            <input 
                type="number" 
                value={form.unitPrice} 
                onChange={e => setForm({...form, unitPrice: e.target.value})} 
            />
            
            <button onClick={handleAddItem} style={{marginTop: 20, width: '100%'}}>+ Adicionar</button>
        </div>

        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Serviço</th>
                <th>Qtd / Medida</th>
                <th>Unitário</th>
                <th>Total</th>
                <th>Ação</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr><td colSpan="5" style={{textAlign: 'center'}}>Nenhum item adicionado.</td></tr>
              ) : (
                items.map(item => {
                    const serviceInfo = getServiceInfo(item.serviceId);
                    const serviceName = serviceInfo ? serviceInfo.name : '...';
                    const serviceUnit = serviceInfo ? serviceInfo.unitOfMeasure : '';

                    return (
                        <tr key={item.id}>
                            <td>{serviceName}</td>
                            <td>
                                {item.quantity} {serviceUnit}
                            </td>
                            <td>R$ {Number(item.unitPrice).toFixed(2)}</td>
                            <td>R$ {(item.unitPrice * item.quantity).toFixed(2)}</td>
                            <td>
                                <button onClick={() => handleDeleteItem(item.id)} className="btn-delete-sm">X</button>
                            </td>
                        </tr>
                    );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}