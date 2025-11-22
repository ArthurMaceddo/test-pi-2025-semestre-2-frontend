// src/features/Clientes/ClienteForm.jsx
import React, { useState } from 'react';
import Input from '../../components/Input';
import Button from '../../components/Button';

function ClienteForm({ onSave }) {
  const [cliente, setCliente] = useState({
    nome: '',
    contato: '',
    empresa: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCliente((prevCliente) => ({
      ...prevCliente,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cliente.nome.trim() === '') {
      alert('O nome do cliente é obrigatório!');
      return;
    }
    onSave(cliente);
    setCliente({ nome: '', contato: '', empresa: '' }); // Limpa o formulário
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Cadastrar Novo Cliente</h2>
      <Input
        label="Nome do Cliente"
        id="nome"
        value={cliente.nome}
        onChange={handleChange}
        placeholder="Nome Completo"
      />
      <Input
        label="Contato"
        id="contato"
        value={cliente.contato}
        onChange={handleChange}
        placeholder="Telefone ou Email"
      />
      <Input
        label="Empresa (Opcional)"
        id="empresa"
        value={cliente.empresa}
        onChange={handleChange}
        placeholder="Nome da Empresa"
      />
      <Button type="submit">Salvar Cliente</Button>
    </form>
  );
}

export default ClienteForm;