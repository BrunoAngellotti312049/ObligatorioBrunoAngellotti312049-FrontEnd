import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  movies: [],
};

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    cargarMovies: (state, action) => {
      state.movies = action.payload; // Aquí se espera un array de películas en el payload
    },
    agregarMovie: (state, action) => {
      const nuevaMovie = action.payload; // Se espera un objeto película en el payload
      state.movies.push(nuevaMovie);
    },
    eliminarMovie: (state, action) => {
      const idMovie = action.payload; // Se espera el ID de la película a eliminar en el payload
      state.movies = state.movies.filter((movie) => movie.id !== idMovie);
    },
  },
});

export const { cargarMovies, agregarMovie, eliminarMovie } =
  moviesSlice.actions;

export default moviesSlice.reducer;
