import { useSelector, useDispatch } from 'react-redux';
import { eliminarPelicula } from '../api.js';
import { eliminarMovie } from '../features/movies/moviesSlice.js';
import { toast } from 'react-toastify';

export default function ItemPelicula({ id, nombre, idCategoria, fechaEstreno }) {
  const categorias = useSelector((state) => state.categories.categories);
  const categoria = categorias.find((c) => c.id === idCategoria);
  const dispatch = useDispatch();

  const handleOnClickDelete = () => {
    const token = localStorage.getItem('token');
    if (token) {
      eliminarPelicula(token, id)
        .then((data) => {
          if (data.codigo === 200) {
            dispatch(eliminarMovie(id));
          }
        })
        .catch((err) => toast.error(err.message));
    }
  };

  return (
    <li className="movie-item">
      <div className="movie-info">
        <span className="movie-emoji">
          {categoria ? categoria.emoji : '🎬'}
        </span>
        <div>
          <p className="movie-name">{nombre}</p>
          <p className="movie-meta">
            {categoria ? categoria.nombre : 'Desconocida'} &mdash; {fechaEstreno}
          </p>
        </div>
      </div>
      <button className="btn-delete" title="Eliminar" onClick={handleOnClickDelete}>
        ✕
      </button>
    </li>
  );
}
