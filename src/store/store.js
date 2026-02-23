import { configureStore } from '@reduxjs/toolkit';
import loginReducer from '../features/login/loginSlice';
import moviesReducer from '../features/movies/moviesSlice';
import categoriesReducer from '../features/categories/categoriesSlice';

export const store = configureStore({
  reducer: {
    login: loginReducer,
    movies: moviesReducer,
    categories: categoriesReducer,
  },
});
