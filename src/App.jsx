import { useEffect, useState } from 'react';
import Home from './components/Home.jsx';
import Login from './components/Login.jsx';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const fecha = new Date();

  useEffect(() => {
    if (!loggedIn) {
      return;
    }

    console.info('Info: usuario conectado:', username);
    console.log('Log: Conectado en:', fecha);
  }, [loggedIn, username]);

  const handleLogin = ({ username, password }) => {
    if (!username.trim() || !password.trim()) {
      setError('Debes ingresar usuario y contraseña.');
      console.error('Error: Por favor llena el correo y contraseña');
      return;
    }

    setUsername(username);
    setError('');
    setLoggedIn(true);
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setUsername('');
    setError('');
  };

  return (
    <div className="app-container">
      <header>
        <h1>Concesionario FastDrive</h1>
        <p>Inicia sesión para acceder a la pantalla principal de venta de carros.</p>
      </header>

      <main>
        {!loggedIn ? (
          <Login onLogin={handleLogin} error={error} />
        ) : (
          <section className="dashboard">
            <div className="dashboard-header">
              <h2>Panel de vehículos</h2>
              <button onClick={handleLogout}>Cerrar sesión</button>
            </div>
            <Home username={username} />
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
