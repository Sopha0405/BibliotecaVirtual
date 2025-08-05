import React, { useState } from 'react';
import LoginForm from './components/organisms/LoginForm';
import RegisterForm from './components/organisms/RegisterForm';
import 'bootstrap/dist/css/bootstrap.min.css';


export default function App() {
  const [mostrarLogin, setMostrarLogin] = useState(true);

  const irARegistro = () => setMostrarLogin(false);
  const irALogin = () => setMostrarLogin(true);

  return (
    <div>
      {mostrarLogin ? (
        <LoginForm onRegisterNavigate={irARegistro} />
      ) : (
        <RegisterForm onLoginNavigate={irALogin} />
      )}
    </div>
  );
}

