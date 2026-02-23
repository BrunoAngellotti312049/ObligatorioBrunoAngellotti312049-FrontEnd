import '../css/Dashboard.css';
import Cabecera from './Cabecera.jsx';
import FormularioPelicula from './FormularioPelicula.jsx';
import TarjetaReporte from './TarjetaReporte.jsx';
import ListaPeliculas from './ListaPeliculas.jsx';
import GraficoBarras from './GraficoBarras.jsx';
import GraficoDonut from './GraficoDonut.jsx';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { obtenerPeliculas, obtenerCategorias } from '../api.js';

import { cargarMovies } from '../features/movies/moviesSlice.js';
import { cargarCategories } from '../features/categories/categoriesSlice.js';

export default function Dashboard() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const peliculas = useSelector((state) => state.movies.movies);
  const categorias = useSelector((state) => state.categories.categories);

  const categoriaFavorita = getCategoriaFavorita(peliculas, categorias);
  const vibeEmoji = getVibeEmoji(peliculas, categorias);

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      navigate('/login');
    }
  }, [navigate]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      obtenerPeliculas(token).then((data) => {
        if (data.codigo === 200) {
          dispatch(cargarMovies(data.peliculas));
        }
      });
    }
  }, [dispatch]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      obtenerCategorias(token).then((data) => {
        if (data.codigo === 200) {
          dispatch(cargarCategories(data.categorias));
        }
      });
    }
  }, [dispatch]);

  return (
    <>
      <Cabecera />
      <main className="main">
        <div className="top-row">
          <FormularioPelicula />
          <div className="reports-col">
            <TarjetaReporte
              titulo="Favorite Category"
              emoji={categoriaFavorita?.emoji}
              etiqueta="Your most watched category"
              valor={categoriaFavorita?.nombre}
            />
            <TarjetaReporte
              titulo="Your Vibe"
              emoji={vibeEmoji}
              etiqueta="Comedy vs Drama ratio"
              valor={
                vibeEmoji === '😄'
                  ? 'You prefer comedies!'
                  : vibeEmoji === '😢'
                    ? 'You prefer dramas!'
                    : 'Balanced!'
              }
            />
          </div>
        </div>
        <ListaPeliculas />
        <div className="charts-row">
          <GraficoBarras />
          <GraficoDonut />
        </div>
      </main>
    </>
  );
}

function getCategoriaFavorita(peliculas, categorias) {
  if (peliculas.length === 0) return null;
  const conteo = {};
  peliculas.forEach((p) => {
    if (conteo[p.idCategoria]) {
      conteo[p.idCategoria] = conteo[p.idCategoria] + 1;
    } else {
      conteo[p.idCategoria] = 1;
    }
  });
  let idFavorita = null;
  let maxConteo = 0;
  for (const id of Object.keys(conteo)) {
    if (conteo[id] > maxConteo) {
      maxConteo = conteo[id];
      idFavorita = id;
    }
  }
  return categorias.find((c) => c.id === Number(idFavorita));
}

function getVibeEmoji(peliculas, categorias) {
  const comedias = peliculas.filter((p) =>
    categorias
      .find((c) => c.id === p.idCategoria)
      ?.nombre.toLowerCase()
      .includes('comedia')
  ).length;
  const dramas = peliculas.filter((p) =>
    categorias
      .find((c) => c.id === p.idCategoria)
      ?.nombre.toLowerCase()
      .includes('drama')
  ).length;
  if (comedias > dramas) return '😄';
  if (dramas > comedias) return '😢';
  return '😐';
}
