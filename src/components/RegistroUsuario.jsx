import { Link } from 'react-router-dom';
import Cabezal from './Cabezal.jsx';
import MensajeError from './MensajeError.jsx';
import '../css/RegistroUsuario.css';
import { useRef, useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { obtenerPaises, registro } from '../api.js';
import { loginExitoso, loginFallido } from '../features/login/loginSlice.js';

export default function RegistroUsuario() {
  const inputUser = useRef(null);
  const inputPass = useRef(null);
  const selectCountry = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const error = useSelector((state) => state.login.error);
  const [paises, setPaises] = useState([]);

  useEffect(() => {
    obtenerPaises().then((data) => {
      setPaises(data.paises);
    });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !inputUser.current.value ||
      !inputPass.current.value ||
      !selectCountry.current.value
    ) {
      dispatch(loginFallido({ mensaje: 'Debes completar todos los campos' }));
      return;
    }
    registro(
      inputUser.current.value,
      inputPass.current.value,
      Number(selectCountry.current.value)
    ).then((data) => {
      if (data.codigo === 200) {
        localStorage.setItem('token', data.token);
        dispatch(loginExitoso(data));
        navigate('/dashboard');
      } else {
        dispatch(loginFallido(data));
      }
    });
  };

  return (
    <>
      <div className="page">
        <div className="card">
          <Cabezal subtitulo="Create your account" />
          {error ? <MensajeError mensaje={error} /> : null}

          <form className="form" noValidate onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="username">Username</label>
              <input
                ref={inputUser}
                id="username"
                type="text"
                placeholder="Choose a username"
              />
            </div>

            <div className="field">
              <label htmlFor="password">Password</label>
              <input
                ref={inputPass}
                id="password"
                type="password"
                placeholder="Choose a password"
              />
            </div>

            <div className="field">
              <label htmlFor="country">Country of residence</label>
              <select ref={selectCountry} id="country" defaultValue="">
                <option value="" disabled>
                  Select your country
                </option>
                {paises.map((pais) => (
                  <option key={pais.id} value={pais.id}>
                    {pais.nombre}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn-primary">
              Create account
            </button>
          </form>

          <p className="footer-link">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </>
  );
}
