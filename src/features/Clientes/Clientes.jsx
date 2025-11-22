import React, { useState, useEffect } from 'react';
import { getClients, createClient, deleteClient } from '../services/clientService';

function Clients() {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '' });

  useEffect(() => { loadClients(); }, []);

  const loadClients = async () => {
    try {
      const res = await getClients();
      setClients(res.data);
    } catch (error) { console.error("Erro ao buscar clientes", error); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createClient(form);
      setForm({ name: '', email: '', phone: '', company: '' });
      loadClients();
    } catch (error) { alert('Erro ao criar cliente'); }
  };

  const handleDelete = async (id) => {
    if(confirm("Deletar cliente?")) {
      await deleteClient(id);
      loadClients();
    }
  };

  return (
    <div className="container">
      <h2>Clientes</h2>
      <form onSubmit={handleSubmit} className="form-row">
        <input placeholder="Nome" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
        <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
        <input placeholder="Telefone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
        <input placeholder="Empresa" value={form.company} onChange={e => setForm({...form, company: e.target.value})} />
        <button type="submit">Salvar</button>
      </form>
      
      <ul className="list-group">
        {clients.map(c => (
          <li key={c.id} className="list-item">
            <span><b>{c.name}</b> ({c.email})</span>
            <button onClick={() => handleDelete(c.id)} className="btn-delete">Excluir</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Clients;