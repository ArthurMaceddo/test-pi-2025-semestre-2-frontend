import React, { useState, useEffect } from 'react';
import { getServices, createService, deleteService } from '../services/serviceService';

export default function Services() {
  const [services, setServices] = useState([]);
  
  // Nomes exatos do Prisma Schema
  const [form, setForm] = useState({ 
    name: '', 
    description: '', 
    unitPrice: '',      // <--- Corrigido (era price)
    unitOfMeasure: ''   // <--- Corrigido (era unit)
  });

  useEffect(() => { loadServices(); }, []);

  const loadServices = async () => {
    try {
      const res = await getServices();
      setServices(Array.isArray(res) ? res : res.data || []);
    } catch (error) {
      console.error("Erro ao carregar serviços:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createService({
        name: form.name,
        description: form.description,
        unitPrice: Number(form.unitPrice), // <--- Envia como unitPrice
        unitOfMeasure: form.unitOfMeasure  // <--- Envia como unitOfMeasure
      });
      
      setForm({ name: '', description: '', unitPrice: '', unitOfMeasure: '' });
      loadServices();
      alert("Serviço criado com sucesso!");
    } catch (error) { 
      console.error(error);
      alert('Erro ao salvar serviço'); 
    }
  };

  const handleDelete = async (id) => {
    if(!confirm("Tem certeza que deseja excluir este serviço?")) return;
    try {
      setServices(current => current.filter(s => s.id !== id));
      await deleteService(id);
      loadServices(); 
    } catch (error) {
      alert("Não foi possível excluir. Este serviço pode estar em uso.");
      loadServices(); 
    }
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Gerenciar Serviços</h2>
        <span style={{color: '#666'}}>Total: {services.length}</span>
      </div>

      <form onSubmit={handleSubmit} className="form-row">
        <input 
            placeholder="Nome do Serviço" 
            value={form.name} 
            onChange={e => setForm({...form, name: e.target.value})} 
            required 
        />
        <input 
            placeholder="Preço (R$)" 
            type="number" 
            step="0.01" 
            value={form.unitPrice} 
            onChange={e => setForm({...form, unitPrice: e.target.value})} 
            required 
        />
        <input 
            placeholder="Unidade (ex: Hora, m²)" 
            value={form.unitOfMeasure} 
            onChange={e => setForm({...form, unitOfMeasure: e.target.value})} 
            required 
        />
        <button type="submit" className="btn-success">Salvar</button>
      </form>

      <div className="list-group">
        {services.length === 0 && <p style={{padding: 20, color: '#777'}}>Nenhum serviço cadastrado.</p>}

        {services.map(s => (
          <div key={s.id} className="list-item">
            <div>
                <strong>{s.name}</strong>
                <span style={{marginLeft: 10, color: '#555'}}>
                   {/* Leitura corrigida aqui também */}
                   R$ {Number(s.unitPrice).toFixed(2)} / {s.unitOfMeasure}
                </span>
            </div>
            <button onClick={() => handleDelete(s.id)} className="btn-delete-sm">Excluir</button>
          </div>
        ))}
      </div>
    </div>
  );
}