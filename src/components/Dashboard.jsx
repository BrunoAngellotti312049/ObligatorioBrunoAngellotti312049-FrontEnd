import '../css/Dashboard.css';
import Cabecera from './Cabecera.jsx';
import FormularioPelicula from './FormularioPelicula.jsx';
import TarjetaReporte from './TarjetaReporte.jsx';
import ListaPeliculas from './ListaPeliculas.jsx';
import GraficoBarras from './GraficoBarras.jsx';
import GraficoDonut from './GraficoDonut.jsx';
import { useEffect } from 'react';
import { toast } from 'react-toastify';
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
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchData = async () => {
      try {
        const categoriasData = await obtenerCategorias(token);
        if (categoriasData.codigo === 200) {
          dispatch(cargarCategories(categoriasData.categorias));
        }

        const peliculasData = await obtenerPeliculas(token);
        if (peliculasData.codigo === 200) {
          dispatch(cargarMovies(peliculasData.peliculas));
        }
      } catch (error) {
        toast.error(error.message);
      }
    };

    void fetchData();
  }, [dispatch, navigate]);

  return (
    <>
      <Cabecera />
      <main className="main">
        <div className="dashboard-grid">
          <div className="col-left">
            <FormularioPelicula />
            <GraficoBarras />
          </div>
          <div className="col-middle">
            <ListaPeliculas />
          </div>
          <div className="col-right">
            <div className="reports-col">
              <TarjetaReporte
                titulo="Categoría favorita"
                emoji={categoriaFavorita?.emoji}
                etiqueta="Tu categoría más vista"
                valor={categoriaFavorita?.nombre}
              />
              <TarjetaReporte
                titulo="Tu estilo"
                emoji={vibeEmoji}
                etiqueta="Ratio comedia vs drama"
                valor={
                  vibeEmoji === '😄'
                    ? '¡Preferís las comedias!'
                    : vibeEmoji === '😢'
                      ? '¡Preferís los dramas!'
                      : '¡Equilibrado!'
                }
              />
            </div>
            <GraficoDonut />
          </div>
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
