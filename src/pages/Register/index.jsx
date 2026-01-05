import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../../services/userService';
import './styles.css'; 

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(form.password !== form.confirmPassword) return alert("Senhas diferentes");
    
    setLoading(true);
    try {
      await registerUser({ name: form.name, email: form.email, password: form.password });
      alert("Sucesso! Faça login.");
      navigate('/login');
    } catch (error) {
      alert("Erro ao criar conta");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        {/* SE VOCÊ LER "Crie sua conta" NA TELA, FUNCIONOU */}
        <h2>Crie sua conta</h2> 
        
        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label>Nome</label>
                <input onChange={e => setForm({...form, name: e.target.value})} required />
            </div>
            <div className="form-group">
                <label>Email</label>
                <input type="email" onChange={e => setForm({...form, email: e.target.value})} required />
            </div>
            <div className="form-group">
                <label>Senha</label>
                <input type="password" onChange={e => setForm({...form, password: e.target.value})} required />
            </div>
            <div className="form-group">
                <label>Confirmar Senha</label>
                <input type="password" onChange={e => setForm({...form, confirmPassword: e.target.value})} required />
            </div>
            <button type="submit" className="btn-register" disabled={loading}>Cadastrar</button>
        </form>
        
        <p style={{marginTop: 20}}>
            Já tem conta? <Link to="/login">Voltar para Login</Link>
        </p>
      </div>
    </div>
  );
}