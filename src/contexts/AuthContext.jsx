import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // Impede a tela de piscar antes de verificar o login

  useEffect(() => {
    // Ao iniciar a aplicação, verifica se já existe sessão salva
    const recoveredUser = localStorage.getItem('@App:user');

    if (recoveredUser) {
      setUser(JSON.parse(recoveredUser));
    }

    setLoading(false);
  }, []);

  async function login(email, password) {
    try {
      // Chama seu backend
      const response = await api.post('/login', { email, password });
      
      const loggedUser = response.data;

      // Salva no estado (memória) e no storage (persistência)
      setUser(loggedUser);
      localStorage.setItem('@App:user', JSON.stringify(loggedUser));
      
      // Se seu backend retornasse um token JWT, salvaríamos aqui também:
      // localStorage.setItem('@App:token', token);
      // api.defaults.headers.Authorization = `Bearer ${token}`;

    } catch (error) {
      // Repassa o erro para o componente tratar visualmente
      throw error; 
    }
  }

  function logout() {
    localStorage.removeItem('@App:user');
    setUser(null);
    // window.location.href = '/login'; // O React Router lidará com o redirecionamento
  }

  return (
    <AuthContext.Provider value={{ signed: !!user, user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook personalizado para facilitar o uso
export function useAuth() {
  return useContext(AuthContext);
}