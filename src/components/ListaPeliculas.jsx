import ItemPelicula from './ItemPelicula';
import { useSelector } from 'react-redux';
import { useState } from 'react';

export default function ListaPeliculas() {
  const peliculas = useSelector((state) => state.movies.movies);
  const [filtro, setFiltro] = useState('all');

  const hoy = new Date();
  const peliculasFiltradas = peliculas.filter((p) => {
    if (filtro === 'all') return true;
    const fecha = new Date(p.fechaEstreno + 'T00:00:00');
    const dias = (hoy - fecha) / (1000 * 60 * 60 * 24);
    if (filtro === 'lastWeek') return dias <= 7;
    if (filtro === 'lastMonth') return dias <= 30;
    return true;
  });

  return (
    <section className="card section-list">
      <div className="list-header">
        <h2 className="section-title">Mis películas</h2>
        <div className="filter-tabs">
          <button
            className={filtro === 'all' ? 'filter-tab active' : 'filter-tab'}
            onClick={() => setFiltro('all')}
          >
            Todas
          </button>
          <button
            className={filtro === 'lastMonth' ? 'filter-tab active' : 'filter-tab'}
            onClick={() => setFiltro('lastMonth')}
          >
            Último mes
          </button>
          <button
            className={filtro === 'lastWeek' ? 'filter-tab active' : 'filter-tab'}
            onClick={() => setFiltro('lastWeek')}
          >
            Última semana
          </button>
        </div>
      </div>

      <ul className="movie-list">
        {peliculasFiltradas.length === 0 ? (
          <li className="list-empty">
            {peliculas.length === 0
              ? 'Aún no agregaste películas.'
              : 'No hay películas en ese período.'}
          </li>
        ) : (
          peliculasFiltradas.map((pelicula) => (
            <ItemPelicula
              key={pelicula.id}
              id={pelicula.id}
              nombre={pelicula.nombre}
              idCategoria={pelicula.idCategoria}
              fechaEstreno={pelicula.fechaEstreno}
            />
          ))
        )}
      </ul>
    </section>
  );
}
