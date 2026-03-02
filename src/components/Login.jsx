import { Link } from 'react-router-dom';
import Cabezal from './Cabezal.jsx';
import MensajeError from './MensajeError.jsx';
import '../css/Login.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../api.js';

export default function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ username: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    login(formData.username, formData.password)
      .then((data) => {
        if (data.codigo === 200) {
          localStorage.setItem('token', data.token);
          navigate('/dashboard');
        } else {
          setError(data.mensaje);
        }
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <>
      <div className="page">
        <div className="card">
          <Cabezal subtitulo="Iniciá sesión en tu cuenta" />
          {error ? <MensajeError mensaje={error} /> : null}

          <form className="form" noValidate onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="username">Usuario</label>
              <input
                id="username"
                type="text"
                placeholder="Ingresá tu usuario"
                value={formData.username}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, username: e.target.value }))
                }
              />
            </div>

            <div className="field">
              <label htmlFor="password">Contraseña</label>
              <input
                id="password"
                type="password"
                placeholder="Ingresá tu contraseña"
                value={formData.password}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, password: e.target.value }))
                }
              />
            </div>

            <button
              disabled={loading || !formData.username || !formData.password}
              type="submit"
              className="btn-primary"
            >
              {loading ? 'Iniciando sesión...' : 'Iniciar sesión'}
            </button>
          </form>
          <p className="footer-link">
            ¿No tenés cuenta? <Link to="/register">Registrate</Link>
          </p>
        </div>
      </div>
    </>
  );
}
