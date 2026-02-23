import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  categories: [],
};

const categoriesSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {
    cargarCategories: (state, action) => {
      state.categories = action.payload;
    },
  },
});

export const { cargarCategories } = categoriesSlice.actions;

export default categoriesSlice.reducer;
