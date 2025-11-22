import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Clients from './pages/Clients';
import Services from './pages/Services';
import BudgetList from './pages/BudgetList';
import BudgetDetail from './pages/BudgetDetails';
import './App.css';

function App() {
  return (
    <Router>
      <nav className="navbar">
        <h1>Sistema de Orçamentos</h1>
        <div className="menu">
          <Link to="/">Orçamentos</Link>
          <Link to="/clients">Clientes</Link>
          <Link to="/services">Serviços</Link>
        </div>
      </nav>
      <div className="main-content">
        <Routes>
          <Route path="/" element={<BudgetList />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/services" element={<Services />} />
          <Route path="/budgets/:id" element={<BudgetDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;