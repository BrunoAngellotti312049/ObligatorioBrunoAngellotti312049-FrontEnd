import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: false,
  token: null,
  error: null,
};

const loginSlice = createSlice({
  name: 'login',
  initialState,
  reducers: {
    loginExitoso(state, action) {
      state.isAuthenticated = true;
      state.token = action.payload.token;
      state.error = null;
    },
    loginFallido(state, action) {
      state.isAuthenticated = false;
      state.error = action.payload.mensaje;
    },
    logout(state) {
      state.isAuthenticated = false;
      state.token = null;
      state.error = null;
    },
  },
});

export const { loginExitoso, logout, loginFallido } = loginSlice.actions;
export default loginSlice.reducer;
