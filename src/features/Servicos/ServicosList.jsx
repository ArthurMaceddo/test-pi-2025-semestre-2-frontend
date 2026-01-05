// src/features/Servicos/ServicosList.jsx
import React from 'react';
import Button from '../../components/Button'; // Verifique se o caminho está certo

function ServicosList({ servicos, onDelete }) {
  return (
    <div className="list-container">
      <h2>Serviços Cadastrados</h2>
      {servicos.length === 0 ? (
        <p>Nenhum serviço cadastrado ainda.</p>
      ) : (
        <ul>
          {servicos.map((servico) => (
            // CORREÇÃO 1: Use o ID como key, não o index
            <li key={servico.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span>
                <strong>{servico.nome}</strong> - R$ {Number(servico.precoBase || servico.unitPrice).toFixed(2)}{' '}
                {servico.descricao && `- ${servico.descricao}`}
              </span>
              
              {/* CORREÇÃO 2: Passa o ID real para a função de deletar */}
              <Button onClick={() => onDelete(servico.id)}>Remover</Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ServicosList;