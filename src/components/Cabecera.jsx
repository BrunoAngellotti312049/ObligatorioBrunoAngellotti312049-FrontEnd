import { useNavigate } from 'react-router-dom';

export default function Cabecera() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-brand">
        <span className="app-logo">🎬</span>
        <span className="app-title">CineLog</span>
      </div>
      <div className="header-user">
        <button className="btn-logout" onClick={handleLogout}>Cerrar sesión</button>
      </div>
    </header>
  );
}
