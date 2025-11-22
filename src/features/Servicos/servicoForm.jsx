// src/features/Servicos/ServicoForm.jsx
import React, { useState } from 'react';
import Input from '../components/Input';
import Button from '../components/Button';

function ServicoForm({ onSave }) {
  const [servico, setServico] = useState({
    nome: '',
    descricao: '',
    precoBase: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setServico((prevServico) => ({
      ...prevServico,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (servico.nome.trim() === '' || servico.precoBase === '') {
      alert('Nome e Preço base do serviço são obrigatórios!');
      return;
    }
    if (isNaN(parseFloat(servico.precoBase))) {
      alert('O preço base deve ser um número válido!');
      return;
    }
    onSave({ ...servico, precoBase: parseFloat(servico.precoBase) });
    setServico({ nome: '', descricao: '', precoBase: '' }); // Limpa o formulário
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Cadastrar Novo Serviço</h2>
      <Input
        label="Nome do Serviço"
        id="nome"
        value={servico.nome}
        onChange={handleChange}
        placeholder="Ex: Consultoria de Marketing"
      />
      <Input
        label="Descrição"
        id="descricao"
        value={servico.descricao}
        onChange={handleChange}
        placeholder="Detalhes do serviço"
        type="textarea" // Nota: Para textarea, teríamos que ajustar o Input componente para renderizar textarea condicionalmente. Por simplicidade, fica como input text.
      />
      <Input
        label="Preço Base"
        id="precoBase"
        type="number"
        value={servico.precoBase}
        onChange={handleChange}
        placeholder="0.00"
      />
      <Button type="submit">Salvar Serviço</Button>
    </form>
  );
}

export default ServicoForm;