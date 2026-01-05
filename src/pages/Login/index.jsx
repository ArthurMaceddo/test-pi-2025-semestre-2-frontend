import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext'; // Ajuste o caminho se necessário
import { useNavigate, Link } from 'react-router-dom';
import './styles.css'; // Importa o CSS da mesma pasta

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  
  const { login } = useAuth(); // Usa o Contexto, que é o jeito profissional
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setIsLoggingIn(true);

    try {
      await login(email, password);
      navigate('/'); // Redireciona para Home
    } catch (err) {
      console.error(err);
      // Pega a mensagem de erro do backend ou coloca uma padrão
      const msg = err.response?.data?.message || 'Falha ao fazer login. Verifique seus dados.';
      setError(msg);
    } finally {
      setIsLoggingIn(false);
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Sistema de Orçamentos</h2>
        <p>Acesse sua conta</p>

        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>E-mail</label>
            <input 
              type="email" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Senha</label>
            <input 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              required 
            />
          </div>
          <button type="submit" className="btn-login" disabled={isLoggingIn}>
            {isLoggingIn ? 'Entrando...' : 'Entrar'}
          </button>
        </form>
        <div style={{ marginTop: '20px', fontSize: '0.9rem', color: '#666' }}>
      Não tem uma conta? <Link to="/register" style={{ color: '#0d4d77ff', fontWeight: 'bold', textDecoration: 'none' }}>Cadastre-se</Link>
   </div>
      </div>
    </div>
  );
}