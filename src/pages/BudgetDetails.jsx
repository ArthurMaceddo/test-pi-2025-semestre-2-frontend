import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBudgetById, getItemsByBudget, addItemToBudget, deleteItem, updateBudgetStatus } from '../services/budgetService';
import { getServices } from '../services/serviceService';

function BudgetDetail() {
  const { id } = useParams();
  const [budget, setBudget] = useState(null);
  const [items, setItems] = useState([]);
  const [services, setServices] = useState([]);
  
  // Form states
  const [selectedServiceId, setSelectedServiceId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [unitPrice, setUnitPrice] = useState(0);

  useEffect(() => { loadAll(); }, [id]);

  const loadAll = async () => {
    try {
      const [bRes, iRes, sRes] = await Promise.all([
        getBudgetById(id),
        getItemsByBudget(id),
        getServices()
      ]);
      setBudget(bRes.data);
      setItems(iRes.data);
      setServices(sRes.data);
    } catch (e) { console.error(e); }
  };

  const handleServiceChange = (e) => {
    const sId = e.target.value;
    setSelectedServiceId(sId);
    const srv = services.find(s => s.id === Number(sId));
    if (srv) setUnitPrice(srv.unitPrice);
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!selectedServiceId) return;
    try {
      await addItemToBudget(id, {
        serviceId: Number(selectedServiceId),
        quantity: Number(quantity),
        unitPrice: Number(unitPrice),
        // Total é calculado no backend
      });
      setQuantity(1);
      loadAll(); // Recarrega para ver o novo Total Geral atualizado pelo backend
    } catch (error) { alert('Erro ao adicionar item'); }
  };

  const handleDeleteItem = async (itemId) => {
    if(confirm("Remover item?")) {
      await deleteItem(itemId);
      loadAll();
    }
  };

  const handleStatusChange = async (newStatus) => {
    try {
      await updateBudgetStatus(id, newStatus);
      loadAll();
    } catch (error) { alert('Erro ao atualizar status'); }
  };

  if (!budget) return <p>Carregando...</p>;

  return (
    <div className="container">
      <Link to="/" className="back-link">← Voltar</Link>
      
      <div className="header-detail">
        <div>
          <h1>{budget.title}</h1>
          <p>Status: <span className={`status-${budget.status}`}>{budget.status}</span></p>
        </div>
        <div className="total-box">
          R$ {budget.totalAmount.toFixed(2)}
        </div>
      </div>

      <div className="status-actions">
        <button onClick={() => handleStatusChange('SENT')}>Marcar Enviado</button>
        <button onClick={() => handleStatusChange('APPROVED')} className="btn-success">Aprovar</button>
        <button onClick={() => handleStatusChange('REJECTED')} className="btn-danger">Rejeitar</button>
      </div>

      <div className="content-row">
        {/* Formulário de Adição */}
        <div className="card-form">
          <h3>Adicionar Item</h3>
          <form onSubmit={handleAddItem}>
            <label>Serviço</label>
            <select value={selectedServiceId} onChange={handleServiceChange} required>
              <option value="">Selecione...</option>
              {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            
            <label>Quantidade</label>
            <input type="number" min="1" value={quantity} onChange={e => setQuantity(e.target.value)} />
            
            <label>Preço Unit. (R$)</label>
            <input type="number" value={unitPrice} onChange={e => setUnitPrice(e.target.value)} />
            
            <button type="submit">Adicionar</button>
          </form>
        </div>

        {/* Lista de Itens */}
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Serviço</th>
                <th>Qtd</th>
                <th>Unitário</th>
                <th>Total</th>
                <th>Ação</th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => {
                 const srvName = services.find(s => s.id === item.serviceId)?.name || '...';
                 return (
                  <tr key={item.id}>
                    <td>{srvName}</td>
                    <td>{item.quantity}</td>
                    <td>R$ {item.unitPrice.toFixed(2)}</td>
                    <td>R$ {item.total.toFixed(2)}</td>
                    <td><button onClick={() => handleDeleteItem(item.id)} className="btn-delete-sm">X</button></td>
                  </tr>
                 );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default BudgetDetail;