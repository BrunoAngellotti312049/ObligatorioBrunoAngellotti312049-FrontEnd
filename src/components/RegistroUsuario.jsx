import { Link } from 'react-router-dom';
import Cabezal from './Cabezal.jsx';
import MensajeError from './MensajeError.jsx';
import '../css/RegistroUsuario.css';
import { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { obtenerPaises, registro } from '../api.js';

export default function RegistroUsuario() {
  const inputUser = useRef(null);
  const inputPass = useRef(null);
  const selectCountry = useRef(null);
  const navigate = useNavigate();
  const [error, setError] = useState(null);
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
      setError('Debes completar todos los campos');
      return;
    }
    registro(
      inputUser.current.value,
      inputPass.current.value,
      Number(selectCountry.current.value)
    ).then((data) => {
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
          <Cabezal subtitulo="Creá tu cuenta" />
          {error ? <MensajeError mensaje={error} /> : null}

          <form className="form" noValidate onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="username">Usuario</label>
              <input
                ref={inputUser}
                id="username"
                type="text"
                placeholder="Elegí un usuario"
              />
            </div>

            <div className="field">
              <label htmlFor="password">Contraseña</label>
              <input
                ref={inputPass}
                id="password"
                type="password"
                placeholder="Elegí una contraseña"
              />
            </div>

            <div className="field">
              <label htmlFor="country">País de residencia</label>
              <select ref={selectCountry} id="country" defaultValue="">
                <option value="" disabled>
                  Seleccioná tu país
                </option>
                {paises.map((pais) => (
                  <option key={pais.id} value={pais.id}>
                    {pais.nombre}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn-primary">
              Crear cuenta
            </button>
          </form>

          <p className="footer-link">
            ¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link>
          </p>
        </div>
      </div>
    </>
  );
}
