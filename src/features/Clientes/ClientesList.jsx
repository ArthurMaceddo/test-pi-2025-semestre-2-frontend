// src/features/Clientes/ClientesList.jsx
import React from 'react';
import Button from '../../components/Button';

function ClientesList({ clientes, onDelete }) {
  return (
    <div className="list-container">
      <h2>Clientes Cadastrados</h2>
      {clientes.length === 0 ? (
        <p>Nenhum cliente cadastrado ainda.</p>
      ) : (
        <ul>
          {clientes.map((cliente, index) => (
            <li key={index}>
              <span>
                <strong>{cliente.nome}</strong> - {cliente.contato} ({cliente.empresa || 'N/A'})
              </span>
              <Button onClick={() => onDelete(index)}>Remover</Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ClientesList;