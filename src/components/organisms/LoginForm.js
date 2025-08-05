
import React, { useState } from 'react';
import FormField from '../molecules/FormField';
import Button from '../atoms/Button';
import { loginUsuario } from '../../services/fakeBackend';

export default function LoginForm({ onRegisterNavigate }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
    setMensaje('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const loginExitoso = await loginUsuario(form.email, form.password);
    if (loginExitoso) {
      setMensaje('Inicio de sesión exitoso');
    } else {
      setError('Credenciales incorrectas');
    }
  };

  return (
    <div className="container d-flex align-items-center justify-content-center min-vh-100">
      <div className="card shadow-lg border-0 rounded-4 p-4" style={{ width: '100%', maxWidth: '480px' }}>
        <div className="card-body">
          <h2 className="card-title text-center mb-4 fw-bold">Iniciar Sesión</h2>
          <form onSubmit={handleSubmit}>
            <FormField
              label="Email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              error={error}
              placeholder="correo@ejemplo.com"
            />
            <FormField
              label="Contraseña"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              error={error}
              placeholder="••••••••"
            />
            <Button type="submit">Entrar</Button>
            {mensaje && <div className="alert alert-success mt-3 text-center">{mensaje}</div>}
            <div className="text-center mt-3">
              <span>¿No tienes una cuenta? </span>
              <button type="button" onClick={onRegisterNavigate} className="btn btn-link p-0">Regístrate</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
