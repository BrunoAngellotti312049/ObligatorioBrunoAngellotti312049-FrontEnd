import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../features/login/loginSlice.js';

export default function Cabecera() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('token');
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-brand">
        <span className="app-logo">🎬</span>
        <span className="app-title">CineLog</span>
      </div>
      <div className="header-user">
        <button className="btn-logout" onClick={handleLogout}>Logout</button>
      </div>
    </header>
  );
}
