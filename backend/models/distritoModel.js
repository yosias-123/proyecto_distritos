// models/distritoModel.js
// Modelo: consultas a MySQL usando Stored Procedures

const pool = require('../config/db');

const DistritoModel = {

  /**
   * Obtiene una página de registros con soporte de búsqueda.
   * @param {string}  search - Texto a buscar (ID, nombre, código postal o supervisión)
   * @param {number}  limit  - Registros por página
   * @param {number}  offset - Desplazamiento (page-1)*limit
   * @returns {{ rows: Array, total: number }}
   */
  async getAll(search = '', limit = 10, offset = 0) {
    const [rows]  = await pool.execute(
      'CALL sp_listar_distritos(?, ?, ?)',
      [search, limit, offset]
    );

    const [count] = await pool.execute(
      'CALL sp_contar_distritos(?, @total)',
      [search]
    );
    const [[{ total }]] = await pool.execute('SELECT @total AS total');

    return { rows: rows[0], total };
  },

  /**
   * Obtiene un distrito por su ID.
   * @param {number} id
   */
  async getById(id) {
    const [rows] = await pool.execute(
      'CALL sp_obtener_distrito(?)',
      [id]
    );
    return rows[0][0] || null;
  },

  /**
   * Crea un nuevo distrito.
   * @param {string} nom_dis
   * @param {string} cod_postal
   * @param {string} supervision
   * @param {number} poblacion
   * @returns {number} ID insertado
   */
  async create(nom_dis, cod_postal, supervision, poblacion) {
    await pool.execute(
      'CALL sp_insertar_distrito(?, ?, ?, ?, @nuevo_id)',
      [nom_dis, cod_postal, supervision, poblacion]
    );
    const [[{ nuevo_id }]] = await pool.execute('SELECT @nuevo_id AS nuevo_id');
    return nuevo_id;
  },

  /**
   * Actualiza un distrito existente.
   * @param {number} id
   * @param {string} nom_dis
   * @param {string} cod_postal
   * @param {string} supervision
   * @param {number} poblacion
   * @returns {number} Filas afectadas
   */
  async update(id, nom_dis, cod_postal, supervision, poblacion) {
    await pool.execute(
      'CALL sp_actualizar_distrito(?, ?, ?, ?, ?, @afectados)',
      [id, nom_dis, cod_postal, supervision, poblacion]
    );
    const [[{ afectados }]] = await pool.execute('SELECT @afectados AS afectados');
    return afectados;
  },

  /**
   * Elimina un distrito por ID.
   * @param {number} id
   * @returns {number} Filas afectadas
   */
  async delete(id) {
    await pool.execute(
      'CALL sp_eliminar_distrito(?, @afectados)',
      [id]
    );
    const [[{ afectados }]] = await pool.execute('SELECT @afectados AS afectados');
    return afectados;
  },
};

module.exports = DistritoModel;
