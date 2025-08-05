import React, { useState } from 'react';
import FormField from '../molecules/FormField';
import Button from '../atoms/Button';
import {
  validarNombre,
  validarEmail,
  validarPassword,
  validarCoincidencia,
} from '../../services/validaciones';
import { existeEmail, registrarUsuario } from '../../services/fakeBackend';

export default function RegisterForm({ onLoginNavigate }) {
  const [form, setForm] = useState({
    nombre: '',
    email: '',
    password: '',
    confirmar: '',
  });

  const [errors, setErrors] = useState({});
  const [mensaje, setMensaje] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
    setMensaje('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validarNombre(form.nombre)) {
      setErrors((prev) => ({ ...prev, nombre: 'Nombre no válido' }));
      return;
    }

    if (!validarEmail(form.email)) {
      setErrors((prev) => ({ ...prev, email: 'Email no válido' }));
      return;
    }

    const emailExiste = await existeEmail(form.email);
    if (emailExiste) {
      setErrors((prev) => ({ ...prev, email: 'Correo ya registrado' }));
      return;
    }

    if (!validarPassword(form.password)) {
      setErrors((prev) => ({ ...prev, password: 'Contraseña insegura' }));
      return;
    }

    if (!validarCoincidencia(form.password, form.confirmar)) {
      setErrors((prev) => ({ ...prev, confirmar: 'Las contraseñas no coinciden' }));
      return;
    }

    await registrarUsuario({
      nombre: form.nombre,
      email: form.email,
      password: form.password,
    });

    setMensaje('Registro exitoso. Redirigiendo al login...');
    setTimeout(() => {
      onLoginNavigate();
    }, 2000);
  };

  return (
    <div className="container d-flex align-items-center justify-content-center min-vh-100">
      <div className="card shadow-lg border-0 rounded-4 p-4" style={{ width: '100%', maxWidth: '480px' }}>
        <div className="card-body">
          <h2 className="card-title text-center mb-4 fw-bold">Crear cuenta</h2>
          <form onSubmit={handleSubmit}>
            <FormField
              label="Nombre"
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              error={errors.nombre}
              placeholder="Tu nombre"
            />
            <FormField
              label="Email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              error={errors.email}
              placeholder="correo@ejemplo.com"
            />
            <FormField
              label="Contraseña"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              error={errors.password}
              placeholder="••••••••"
            />
            <FormField
              label="Confirmar Contraseña"
              type="password"
              name="confirmar"
              value={form.confirmar}
              onChange={handleChange}
              error={errors.confirmar}
              placeholder="Repite la contraseña"
            />
            <Button type="submit">Registrarse</Button>
            {mensaje && <div className="alert alert-success mt-3 text-center">{mensaje}</div>}
            <div className="text-center mt-3">
              <span>¿Ya tienes una cuenta? </span>
              <button type="button" onClick={onLoginNavigate} className="btn btn-link p-0">Inicia sesión</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}