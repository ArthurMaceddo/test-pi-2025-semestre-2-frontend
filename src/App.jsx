import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// --- IMPORTAÇÃO DAS PÁGINAS ---
import Login from './pages/Login/index';
import Register from './pages/Register/index';
import BudgetList from './pages/BudgetList';     
import BudgetDetail from './pages/BudgetDetails'; // Confirme se o arquivo termina com 's' mesmo
import Services from './pages/Services';       
import Clients from './pages/Clients/index'; 

// 1. Componente que Protege a Rota
const PrivateRoute = () => {
  const { signed, loading } = useAuth();

  if (loading) {
    return <div className="loading-screen">Carregando sistema...</div>;
  }

  // Se logado, renderiza o AppLayout (Menu + Outlet). Se não, Login.
  return signed ? <AppLayout /> : <Navigate to="/login" />;
};

// 2. O Layout com o Menu
const AppLayout = () => {
  const { logout, user } = useAuth();

  return (
    <div className="app-structure">
      <nav className="navbar">
        <div className="nav-brand">
          <strong>Financial Management</strong>
        </div>
        
        {/* LINKS DO MENU */}
        <div className="nav-links">
          <Link to="/">Orçamentos</Link>
          <Link to="/clients">Clientes</Link>
          <Link to="/services">Serviços</Link>
        </div>
        
        <div className="nav-user">
          <span>Olá, {user?.name}</span>
          <button onClick={logout} className="btn-logout">Sair</button>
        </div>
      </nav>
      
      {/* --- A CORREÇÃO PRINCIPAL ESTÁ AQUI --- */}
      {/* O Outlet é a "janela" onde o conteúdo das páginas aparece */}
      <main className="main-content">
        <Outlet /> 
      </main>
    </div>
  );
};

// 3. Configuração das Rotas
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          
          {/* === ROTAS PÚBLICAS (Login e Cadastro) === */}
          {/* Elas precisam estar EXPLÍCITAS aqui fora */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* === ROTAS PROTEGIDAS (Só acessa logado) === */}
          {/* Todas estas páginas vão aparecer DENTRO do <Outlet /> do AppLayout */}
          <Route element={<PrivateRoute />}>
            <Route path="/" element={<BudgetList />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/budgets/:id" element={<BudgetDetail />} />
            <Route path="/services" element={<Services />} />
          </Route>
          
          {/* Rota Padrão (Redireciona endereços errados para a home) */}
          <Route path="*" element={<Navigate to="/" />} />

        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}