import { Link } from 'react-router-dom';
import Cabezal from './Cabezal.jsx';
import MensajeError from './MensajeError.jsx';
import '../css/Login.css';
import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../api.js';

export default function Login() {
  const inputUser = useRef(null);
  const inputPass = useRef(null);
  const navigate = useNavigate();
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputUser.current.value || !inputPass.current.value) {
      setError('Debes completar todos los campos');
      return;
    }
    login(inputUser.current.value, inputPass.current.value).then((data) => {
      if (data.codigo === 200) {
        localStorage.setItem('token', data.token);
        navigate('/dashboard');
      } else {
        setError(data.mensaje);
      }
    });
  };

  return (
    <>
      <div className="page">
        <div className="card">
          <Cabezal subtitulo="Sign in to your account" />
          {error ? <MensajeError mensaje={error} /> : null}

          <form className="form" noValidate onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="username">Username</label>
              <input
                ref={inputUser}
                id="username"
                type="text"
                placeholder="Enter your username"
              />
            </div>

            <div className="field">
              <label htmlFor="password">Password</label>
              <input
                ref={inputPass}
                id="password"
                type="password"
                placeholder="Enter your password"
              />
            </div>

            <button type="submit" className="btn-primary">
              Sign in
            </button>
          </form>
          <p className="footer-link">
            Don't have an account? <Link to="/register">Register</Link>
          </p>
        </div>
      </div>
    </>
  );
}
