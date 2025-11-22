import React, { useState, useEffect } from 'react';
import { getServices, createService, deleteService } from '../services/serviceService';

function Services() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', unitPrice: '', unitOfMeasure: '' });

  useEffect(() => { loadServices(); }, []);

  const loadServices = async () => {
    const res = await getServices();
    setServices(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createService({
        ...form,
        unitPrice: parseFloat(form.unitPrice) // Backend espera Float [cite: 462]
      });
      setForm({ name: '', description: '', unitPrice: '', unitOfMeasure: '' });
      loadServices();
    } catch (error) { alert('Erro ao salvar serviço'); }
  };

  const handleDelete = async (id) => {
    if(confirm("Deletar serviço?")) {
      await deleteService(id);
      loadServices();
    }
  };

  return (
    <div className="container">
      <h2>Serviços</h2>
      <form onSubmit={handleSubmit} className="form-row">
        <input placeholder="Nome" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
        <input placeholder="Preço Unitário" type="number" value={form.unitPrice} onChange={e => setForm({...form, unitPrice: e.target.value})} required />
        <input placeholder="Unidade (ex: Hora)" value={form.unitOfMeasure} onChange={e => setForm({...form, unitOfMeasure: e.target.value})} required />
        <button type="submit">Salvar</button>
      </form>

      <ul className="list-group">
        {services.map(s => (
          <li key={s.id} className="list-item">
            <span><b>{s.name}</b> - R$ {s.unitPrice}/{s.unitOfMeasure}</span>
            <button onClick={() => handleDelete(s.id)} className="btn-delete">Excluir</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Services;