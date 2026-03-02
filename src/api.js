const BASE_URL = 'https://movielist.develotion.com';

//RESPUESTA LOGIN
/**
 * @typedef {Object} LoginResponse
 * @property {number} codigo - 200 on success, 409 on failure
 * @property {string} [token] - JWT token (only on success)
 * @property {string} [mensaje] - Error message (only on failure)
 */

//OBJECTO PAIS RETORNADO POR LA API
/**
 * @typedef {Object} Pais
 * @property {number} id
 * @property {string} nombre
 * @property {string} moneda
 * @property {number} latitud
 * @property {number} longitud
 */

//RESPUESTA OBTENER PAISES
/**
 * @typedef {Object} PaisesResponse
 * @property {number} codigo - 200 on success
 * @property {Pais[]} paises - List of countries
 */

//OBJETO PELICULA RETORNADO POR LA API
/**
 * @typedef {Object} Pelicula
 * @property {number} id
 * @property {string} nombre
 * @property {number} idCategoria
 * @property {string} fechaEstreno
 * @property {number} idUsuario
 */

//RESPUESTA OBTENER PELICULAS
/**
 * @typedef {Object} PeliculasResponse
 * @property {number} codigo - 200 on success
 * @property {Pelicula[]} peliculas - List of movies
 */

//RESPUESTA AGREGAR PELICULA
/**
 * @typedef {Object} AgregarPeliculaResponse
 * @property {number} codigo - 200 on success
 * @property {number} id - ID of the newly created movie
 * @property {string} mensaje - Success or error message
 */

//RESPUESTA ELIMINAR PELICULA
/**
 * @typedef {Object} EliminarPeliculaResponse
 * @property {number} codigo - 200 on success, 404 on failure
 * @property {string} mensaje - Success or error message
 */

//OBJETO CATEGORIA RETORNADO POR LA API
/**
 * @typedef {Object} Categoria
 * @property {number} id
 * @property {string} nombre
 * @property {number} edad_requerida
 * @property {string} estado
 * @property {string} emoji
 */

//RESPUESTA OBTENER CATEGORIAS
/**
 * @typedef {Object} CategoriasResponse
 * @property {number} codigo - 200 on success
 * @property {Categoria[]} categorias - List of categories
 */

/**
 * Inicia sesión con el nombre de usuario y contraseña proporcionados
 * @param {string} usuario
 * @param {string} password
 * @returns {Promise<LoginResponse>}
 */
export function login(usuario, password) {
  return fetch(`${BASE_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ usuario, password }),
  }).then((res) => {
    if (res.status === 500)
      throw new Error('Server error: Please try again later.');
    return res.json().then((data) => ({ ...data, codigo: res.status }));
  });
}

/**
 * Registra un nuevo usuario con el nombre de usuario, contraseña y país de residencia
 * @param {string} usuario
 * @param {string} password
 * @param {number} idPais
 * @returns {Promise<LoginResponse>}
 */
export function registro(usuario, password, idPais) {
  return fetch(`${BASE_URL}/usuarios`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ usuario, password, idPais }),
  }).then((res) => res.json());
}

/**
 * Obtiene la lista de países disponibles para el registro
 * @returns {Promise<PaisesResponse>}
 */
export function obtenerPaises() {
  return fetch(`${BASE_URL}/paises`, {
    headers: {
      'Content-Type': 'application/json',
    },
  }).then((res) => res.json());
}

/**
 * Obtiene la lista de películas del usuario autenticado
 * @param {string} token
 * @returns {Promise<PeliculasResponse>}
 */
export function obtenerPeliculas(token) {
  return fetch(`${BASE_URL}/peliculas`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then((res) => res.json());
}

/**
 * Obtiene la lista de categorías disponibles para las películas
 * @param {string} token
 * @returns {Promise<CategoriasResponse>}
 */
export function obtenerCategorias(token) {
  return fetch(`${BASE_URL}/categorias`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then((res) => res.json());
}

/**
 * Agrega una nueva película a la lista del usuario autenticado
 * @param {string} token
 * @param {string} nombre
 * @param {number} idCategoria
 * @param {string} fecha - Fecha de estreno en formato YYYY-MM-DD
 * @returns {Promise<AgregarPeliculaResponse>}
 */
export function agregarPelicula(token, nombre, idCategoria, fecha) {
  return fetch(`${BASE_URL}/peliculas`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ nombre, idCategoria, fecha }),
  }).then((res) => res.json());
}

/**
 * Elimina una película del usuario autenticado
 * @param {string} token
 * @param {number} id - ID of the movie to delete
 * @returns {Promise<EliminarPeliculaResponse>}
 */
export function eliminarPelicula(token, id) {
  return fetch(`${BASE_URL}/peliculas/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then((res) => res.json());
}
