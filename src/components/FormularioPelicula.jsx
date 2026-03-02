import { useSelector, useDispatch } from 'react-redux';
import { useRef, useState } from 'react';
import { agregarPelicula } from '../api.js';
import { agregarMovie } from '../features/movies/moviesSlice.js';
import MensajeError from './MensajeError.jsx';

export default function FormularioPelicula() {
  const categorias = useSelector((state) => state.categories.categories);
  const dispatch = useDispatch();
  const inputName = useRef(null);
  const inputReleaseDate = useRef(null);
  const selectCategory = useRef(null);
  const [error, setError] = useState(null);

  const hoy = new Date().toISOString().split('T')[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !inputName.current.value ||
      !inputReleaseDate.current.value ||
      !selectCategory.current.value
    ) {
      setError('Debes completar todos los campos');
      return;
    }
    const token = localStorage.getItem('token');
    if (token) {
      agregarPelicula(
        token,
        inputName.current.value,
        Number(selectCategory.current.value),
        inputReleaseDate.current.value
      ).then((data) => {
        if (data.codigo === 200) {
          dispatch(agregarMovie({
            id: data.id,
            nombre: inputName.current.value,
            idCategoria: Number(selectCategory.current.value),
            fechaEstreno: inputReleaseDate.current.value,
          }));
          setError(null);
          inputName.current.value = '';
          inputReleaseDate.current.value = '';
          selectCategory.current.value = '';
        }
      });
    }
  };

  return (
    <section className="card section-add">
      <h2 className="section-title">Agregar película</h2>
      <form className="form" noValidate onSubmit={handleSubmit}>
        {error ? <MensajeError mensaje={error} /> : null}
        <div className="field">
          <label htmlFor="category">Categoría</label>
          <select ref={selectCategory} id="category" defaultValue="">
            <option value="" disabled>
              Seleccioná una categoría
            </option>
            {categorias.map((categoria) => (
              <option key={categoria.id} value={categoria.id}>
                {categoria.emoji} {categoria.nombre}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="movie-name">Nombre de la película</label>
          <input
            ref={inputName}
            id="movie-name"
            type="text"
            placeholder="Ej: Interstellar"
          />
        </div>

        <div className="field">
          <label htmlFor="release-date">Fecha de estreno</label>
          <input
            ref={inputReleaseDate}
            id="release-date"
            type="date"
            max={hoy}
          />
        </div>

        <button type="submit" className="btn-primary">
          Agregar
        </button>
      </form>
    </section>
  );
}
