// src/features/Servicos/ServicosList.jsx
import React from 'react';
import Button from '../../components/Button';

function ServicosList({ servicos, onDelete }) {
  return (
    <div className="list-container">
      <h2>Serviços Cadastrados</h2>
      {servicos.length === 0 ? (
        <p>Nenhum serviço cadastrado ainda.</p>
      ) : (
        <ul>
          {servicos.map((servico, index) => (
            <li key={index}>
              <span>
                <strong>{servico.nome}</strong> - R${servico.precoBase.toFixed(2)}{' '}
                {servico.descricao && `- ${servico.descricao}`}
              </span>
              <Button onClick={() => onDelete(index)}>Remover</Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ServicosList;