import React, { useState, useEffect } from 'react';
import { getClients, createClient, deleteClient } from '../../services/clientService';

export default function Clients() {
  const [clients, setClients] = useState([]);
  
  // Estado do formulário
  const [form, setForm] = useState({ 
    name: '', 
    email: '', 
    phone: '', 
    company: '' 
  });

  useEffect(() => { 
    loadClients(); 
  }, []);

  const loadClients = async () => {
    try {
      const data = await getClients();
      // Garante que é array, mesmo se o backend devolver { data: [] }
      setClients(Array.isArray(data) ? data : data.data || []);
    } catch (error) {
      console.error("Erro ao carregar clientes:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!form.name || !form.email) {
      return alert("Nome e Email são obrigatórios.");
    }

    try {
      await createClient(form);
      setForm({ name: '', email: '', phone: '', company: '' }); // Limpa form
      loadClients(); // Recarrega lista
      alert("Cliente cadastrado com sucesso!");
    } catch (error) {
      console.error("Erro detalhado:", error); // Isso vai mostrar o erro real no F12
      
      // Tenta pegar a mensagem específica do backend (Ex: "E-mail já existe")
      // Se for erro de conexão ou 404, mostra mensagem genérica
      const msg = error.response?.data?.message || "Erro ao conectar com o servidor. Verifique se o Backend está rodando.";
      
      alert(`Erro: ${msg}`);
    }
  };

  const handleDelete = async (id) => {
    if(!confirm("Tem certeza que deseja remover este cliente?")) return;
    
    try {
      await deleteClient(id);
      loadClients();
    } catch (error) {
      console.error(error);
      alert("Erro ao deletar. Verifique se o cliente não tem orçamentos vinculados.");
    }
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Gerenciar Clientes</h2>
        <span style={{color: '#666'}}>Total: {clients.length}</span>
      </div>
      
      <form onSubmit={handleSubmit} className="form-row">
        <input 
          placeholder="Nome do Cliente *" 
          value={form.name} 
          onChange={e => setForm({...form, name: e.target.value})} 
          required 
        />
        <input 
          placeholder="E-mail *" 
          type="email"
          value={form.email} 
          onChange={e => setForm({...form, email: e.target.value})} 
          required 
        />
        <input 
          placeholder="Telefone" 
          value={form.phone} 
          onChange={e => setForm({...form, phone: e.target.value})} 
        />
        <input 
          placeholder="Empresa" 
          value={form.company} 
          onChange={e => setForm({...form, company: e.target.value})} 
        />
        <button type="submit" className="btn-success">Salvar</button>
      </form>

      <div className="grid">
        {clients.length === 0 && <p>Nenhum cliente cadastrado.</p>}
        
        {clients.map(client => (
          <div key={client.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <h3>{client.name}</h3>
                <button 
                  onClick={() => handleDelete(client.id)} 
                  className="btn-delete-sm"
                  title="Excluir Cliente"
                >
                  X
                </button>
            </div>
            
            <p><strong>Email:</strong> {client.email}</p>
            <p><strong>Tel:</strong> {client.phone || '-'}</p>
            <p><strong>Empresa:</strong> {client.company || '-'}</p>
          </div>
        ))}
      </div>
    </div>
  );
}