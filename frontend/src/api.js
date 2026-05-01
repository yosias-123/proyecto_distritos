// src/api.js
// Capa de comunicación con el Backend (fetch)

const BASE_URL = 'http://localhost:3000/api/distritos';

/**
 * Obtiene la lista paginada de distritos con búsqueda opcional.
 * @param {number} page
 * @param {number} limit
 * @param {string} search
 */
export async function fetchDistritos(page = 1, limit = 10, search = '') {
  const params = new URLSearchParams({ page, limit, search });
  const res    = await fetch(`${BASE_URL}?${params}`);
  if (!res.ok) throw new Error('Error al obtener los distritos.');
  return res.json(); // { success, data, pagination }
}

/**
 * Obtiene un distrito por ID.
 * @param {number} id
 */
export async function fetchDistritoById(id) {
  const res = await fetch(`${BASE_URL}/${id}`);
  if (!res.ok) throw new Error('Distrito no encontrado.');
  return res.json();
}

/**
 * Crea un nuevo distrito.
 * @param {{ nom_dis: string, cod_postal: string }} payload
 */
export async function createDistrito(payload) {
  const res = await fetch(BASE_URL, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || 'Error al crear el distrito.');
  }
  return res.json();
}

/**
 * Actualiza un distrito existente.
 * @param {number} id
 * @param {{ nom_dis: string, cod_postal: string }} payload
 */
export async function updateDistrito(id, payload) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method:  'PUT',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || 'Error al actualizar el distrito.');
  }
  return res.json();
}

/**
 * Elimina un distrito.
 * @param {number} id
 */
export async function deleteDistrito(id) {
  const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || 'Error al eliminar el distrito.');
  }
  return res.json();
}
