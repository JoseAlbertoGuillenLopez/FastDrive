import { useState } from 'react';

function Login({ onLogin, error }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    onLogin({ username, password });
  };

  return (
    <section className="login-card">
      <h2>Acceso FastDrive</h2>
      <p>Ingresa con tus datos para ver el inventario y gestionar los carros.</p>
      <form onSubmit={handleSubmit}>
        <label>
          Usuario
          <input
            type="text"
            name="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="ej. juan123"
            autoComplete="username"
          />
        </label>
        <label>
          Contraseña
          <input
            type="password"
            name="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Tu contraseña"
            autoComplete="current-password"
          />
        </label>
        {error && <p className="error-message">{error}</p>}
        <button type="submit">Entrar</button>
      </form>
    </section>
  );
}

export default Login;
