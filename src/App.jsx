import { useEffect, useState } from 'react';
import Home from './components/Home.jsx';
import Login from './components/Login.jsx';
import Stats from './components/Stats.jsx';
import AddCar from './components/AddCar.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';

// Inventario precargado de carros de lujo por defecto
const PRESET_CARS = [
  {
    id: 1,
    brand: 'Porsche',
    model: '911 Turbo S',
    year: 2024,
    price: 230400,
    type: 'Deportivo',
    hp: 650,
    transmision: 'Automático',
    fuel: 'Gasolina',
    description: 'Icono de la velocidad con motor bóxer de seis cilindros, tracción total activa y una aceleración de 0 a 100 km/h en 2.7 segundos.'
  },
  {
    id: 2,
    brand: 'Tesla',
    model: 'Model S Plaid',
    year: 2023,
    price: 89990,
    type: 'Eléctrico',
    hp: 1020,
    transmision: 'Automático',
    fuel: 'Eléctrico',
    description: 'Sedán eléctrico de altas prestaciones con tres motores, autonomía estimada de 637 km y aceleración espectacular de 0 a 100 en 2.1 segundos.'
  },
  {
    id: 3,
    brand: 'BMW',
    model: 'X7 M60i',
    year: 2024,
    price: 108700,
    type: 'SUV',
    hp: 523,
    transmision: 'Automático',
    fuel: 'Híbrido',
    description: 'SUV de lujo de tres filas con motor V8 Mild Hybrid, confort premium refinado y el dinamismo deportivo característico de la división M.'
  },
  {
    id: 4,
    brand: 'Audi',
    model: 'e-tron GT',
    year: 2023,
    price: 106500,
    type: 'Eléctrico',
    hp: 637,
    transmision: 'Automático',
    fuel: 'Eléctrico',
    description: 'Gran turismo eléctrico con diseño aerodinámico fluido, sistema eléctrico de 800 voltios para carga ultrarrápida y manejo preciso.'
  },
  {
    id: 5,
    brand: 'Mercedes-Benz',
    model: 'Clase C 300',
    year: 2023,
    price: 46900,
    type: 'Sedán',
    hp: 255,
    transmision: 'Automático',
    fuel: 'Híbrido',
    description: 'Sedán ejecutivo compacto y elegante con sistema híbrido ligero de 48 V, pantalla táctil central de 11.9 pulgadas y cabina ultra-tecnológica.'
  },
  {
    id: 6,
    brand: 'Ford',
    model: 'Mustang Dark Horse',
    year: 2024,
    price: 59200,
    type: 'Deportivo',
    hp: 500,
    transmision: 'Manual',
    fuel: 'Gasolina',
    description: 'Edición de pista homologada para calle con motor V8 Coyote de 5.0 litros atmosférico ajustado, suspensión MagneRide y diseño agresivo.'
  }
];

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  
  // Estado para la navegación lateral de pestañas (inventory, stats, add, about, contact)
  const [currentTab, setCurrentTab] = useState('inventory');
  
  // Estado para el menú lateral en dispositivos móviles (abierto/cerrado)
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Estado del inventario de carros (se lee de localStorage o preset)
  const [cars, setCars] = useState(() => {
    const saved = localStorage.getItem('fastdrive_inventory');
    return saved ? JSON.parse(saved) : PRESET_CARS;
  });

  // Estado para el sistema de Toasts (Notificaciones en pantalla)
  const [toasts, setToasts] = useState([]);
  const fecha = new Date();

  // Guardar en localStorage cada vez que el inventario cambie
  useEffect(() => {
    localStorage.setItem('fastdrive_inventory', JSON.stringify(cars));
  }, [cars]);

  useEffect(() => {
    if (!loggedIn) {
      return;
    }

    console.info('Info: usuario conectado:', username);
    console.log('Log: Conectado en:', fecha);
  }, [loggedIn, username]);

  // Manejar el ciclo de vida de los Toasts para eliminarlos automáticamente
  const showToast = (title, desc, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, title, desc, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Login handler
  const handleLogin = ({ username, password }) => {
    if (!username.trim() || !password.trim()) {
      setError('Debes ingresar un usuario y una contraseña.');
      console.error('Error: Por favor llena el correo y contraseña');
      return;
    }

    setUsername(username);
    setError('');
    setLoggedIn(true);
    showToast('Sesión Iniciada', `Bienvenido al panel administrativo, ${username}.`, 'success');
  };

  // Logout handler
  const handleLogout = () => {
    setLoggedIn(false);
    setUsername('');
    setError('');
    setCurrentTab('inventory');
    setSidebarOpen(false);
    showToast('Sesión Cerrada', 'Has salido del sistema administrativo correctamente.', 'success');
  };

  // CRUD: Agregar auto
  const handleAddCar = (newCar) => {
    setCars((prev) => [newCar, ...prev]);
    setCurrentTab('inventory');
    showToast('Auto Registrado', `El ${newCar.brand} ${newCar.model} fue agregado con éxito al inventario.`, 'success');
  };

  // CRUD: Eliminar auto
  const handleDeleteCar = (id) => {
    const carToDelete = cars.find((c) => c.id === id);
    setCars((prev) => prev.filter((c) => c.id !== id));
    showToast(
      'Vehículo Eliminado', 
      carToDelete ? `Se eliminó el ${carToDelete.brand} ${carToDelete.model} del catálogo.` : 'El auto fue eliminado del catálogo.',
      'error'
    );
  };

  // Agendar Test Drive
  const handleScheduleTestDrive = ({ carModel, date, name }) => {
    showToast(
      'Cita de Prueba Agendada',
      `Hola ${name}, hemos agendado tu prueba para el ${carModel} el día ${date}.`,
      'success'
    );
  };

  // Enviar formulario de contacto
  const handleContactSubmit = ({ name }) => {
    showToast(
      'Mensaje Enviado',
      `Gracias ${name}, tu mensaje ha sido enviado. Un asesor te responderá pronto.`,
      'success'
    );
  };

  // Renderizar vistas según pestaña activa
  const renderContent = () => {
    switch (currentTab) {
      case 'inventory':
        return (
          <Home 
            username={username} 
            cars={cars} 
            onDeleteCar={handleDeleteCar} 
            onScheduleTestDrive={handleScheduleTestDrive} 
          />
        );
      case 'stats':
        return <Stats cars={cars} />;
      case 'add':
        return <AddCar onAddCar={handleAddCar} />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact onContactSubmit={handleContactSubmit} />;
      default:
        return <Home username={username} cars={cars} onDeleteCar={handleDeleteCar} onScheduleTestDrive={handleScheduleTestDrive} />;
    }
  };

  // Si no está logueado, mostrar pantalla de Login
  if (!loggedIn) {
    return (
      <div className="app-container" style={{ justifyContent: 'center', alignItems: 'center' }}>
        <Login onLogin={handleLogin} error={error} />
        
        {/* Toast rendering inside login container */}
        <div className="toasts-container">
          {toasts.map((toast) => (
            <div className="toast" key={toast.id}>
              <div className={`toast-icon ${toast.type}`}>
                {toast.type === 'success' ? (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" style={{ width: '14px', height: '14px' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" style={{ width: '14px', height: '14px' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                  </svg>
                )}
              </div>
              <div className="toast-body">
                <span className="toast-title">{toast.title}</span>
                <p className="toast-desc">{toast.desc}</p>
              </div>
              <button className="toast-close" onClick={() => removeToast(toast.id)}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" style={{ width: '16px', height: '16px' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="app-container" style={{ padding: 0 }}>
      
      {/* Mobile Top Header */}
      <header className="mobile-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div className="sidebar-logo" style={{ width: '30px', height: '30px' }}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" style={{ width: '16px', height: '16px' }}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124l-.32-5.126c-.035-.557-.506-.983-1.063-.983H15" />
            </svg>
          </div>
          <span className="brand-text" style={{ fontSize: '1.15rem' }}>FastDrive</span>
        </div>
        <button 
          className="mobile-menu-btn" 
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
      </header>

      <div className="dashboard-layout">
        
        {/* Sidebar Nav */}
        <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
          <div className="sidebar-brand">
            <div className="sidebar-logo">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124l-.32-5.126c-.035-.557-.506-.983-1.063-.983H15" />
              </svg>
            </div>
            <span className="brand-text">FastDrive</span>
          </div>

          <nav className="sidebar-nav">
            <button 
              className={`nav-link ${currentTab === 'inventory' ? 'active' : ''}`}
              onClick={() => { setCurrentTab('inventory'); setSidebarOpen(false); }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 13.5h3.86a2.25 2.25 0 0 1 2.008 1.24l.885 1.77a2.25 2.25 0 0 0 2.007 1.24h1.98a2.25 2.25 0 0 0 2.007-1.24l.885-1.77a2.25 2.25 0 0 1 2.007-1.24h3.86m-18 0h18a2.25 2.25 0 0 1 2.25 2.25v4.25a2.25 2.25 0 0 1-2.25 2.25H2.25A2.25 2.25 0 0 1 0 18v-4.25a2.25 2.25 0 0 1 2.25-2.25Zm0-9h18A2.25 2.25 0 0 1 22 6.75v4.25a2.25 2.25 0 0 1-2.25 2.25H2.25A2.25 2.25 0 0 1 0 11V6.75A2.25 2.25 0 0 1 2.25 4.5Z" />
              </svg>
              Catálogo
            </button>

            <button 
              className={`nav-link ${currentTab === 'stats' ? 'active' : ''}`}
              onClick={() => { setCurrentTab('stats'); setSidebarOpen(false); }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z" />
              </svg>
              Estadísticas
            </button>

            <button 
              className={`nav-link ${currentTab === 'add' ? 'active' : ''}`}
              onClick={() => { setCurrentTab('add'); setSidebarOpen(false); }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
              Agregar Auto
            </button>

            <button 
              className={`nav-link ${currentTab === 'about' ? 'active' : ''}`}
              onClick={() => { setCurrentTab('about'); setSidebarOpen(false); }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 11.708 1.257l-.027.016a5.13 5.13 0 00-.252.934l-.003.012a3.71 3.71 0 00-.057.837.75.75 0 001.5 0c0-.18.006-.359.018-.538.008-.12.02-.24.037-.358l.003-.016c.016-.1.015-.17.015-.22a1.5 1.5 0 01.75-1.288l.035-.02a.75.75 0 11.75 1.299l-.028.016a3 3 0 00-.782.998.75.75 0 001.372.614 4.5 4.5 0 011.247-1.564l.03-.026a.75.75 0 111.026 1.096l-.024.022a6 6 0 00-1.875 3.018.75.75 0 001.442.413c.092-.32.222-.628.388-.916a.75.75 0 111.299.75 9 9 0 01-1.077 1.488.75.75 0 001.116 1.004l.024-.027a10.5 10.5 0 001.692-2.91.75.75 0 001.399.537c.075-.2.137-.406.185-.618a.75.75 0 111.45.388 12.012 12.012 0 01-2.235 4.385.75.75 0 001.164.948l.024-.03a13.5 13.5 0 002.046-4.577.75.75 0 001.443.4c.05-.183.088-.37.113-.56a.75.75 0 111.486.2c.007-.05.01-.1.015-.15V11.25" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" />
              </svg>
              Acerca de
            </button>

            <button 
              className={`nav-link ${currentTab === 'contact' ? 'active' : ''}`}
              onClick={() => { setCurrentTab('contact'); setSidebarOpen(false); }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375m-13.5 3.01h18c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125h-18C2.439 4.5 1.935 5.004 1.935 5.625v7.01c0 .621.504 1.125 1.125 1.125Zm0 0v1.75a3 3 0 0 0 3 3h1.875A3.75 3.75 0 0 0 12 18a3.75 3.75 0 0 0 3.19-1.615H17.1a3 3 0 0 0 3-3v-1.75" />
              </svg>
              Contacto
            </button>
          </nav>

          <div className="sidebar-footer">
            <div className="user-profile">
              <div className="user-avatar">
                {username ? username.substring(0, 2) : 'AS'}
              </div>
              <div className="user-info">
                <span className="user-name">{username || 'Asesor FastDrive'}</span>
                <span className="user-role">Administrador</span>
              </div>
            </div>
            <button className="btn-logout" onClick={handleLogout}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" style={{ width: '15px', height: '15px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15M12 9l3 3m0 0-3 3m3-3H2.25" />
              </svg>
              Cerrar Sesión
            </button>
          </div>
        </aside>

        {/* Backdrop for closing mobile sidebar */}
        {sidebarOpen && (
          <div 
            style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.5)', zIndex: 98 }}
            onClick={() => setSidebarOpen(false)}
          ></div>
        )}

        {/* Main Content Pane */}
        <main className="main-content">
          {renderContent()}
        </main>

      </div>

      {/* Screen Toast Notifications Portal */}
      <div className="toasts-container">
        {toasts.map((toast) => (
          <div className="toast" key={toast.id}>
            <div className={`toast-icon ${toast.type}`}>
              {toast.type === 'success' ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" style={{ width: '14px', height: '14px' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" style={{ width: '14px', height: '14px' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              )}
            </div>
            <div className="toast-body">
              <span className="toast-title">{toast.title}</span>
              <p className="toast-desc">{toast.desc}</p>
            </div>
            <button className="toast-close" onClick={() => removeToast(toast.id)}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" style={{ width: '16px', height: '16px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;
