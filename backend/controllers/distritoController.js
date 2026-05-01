// controllers/distritoController.js
// Controlador: lógica de negocio, validaciones y gestión de errores

const DistritoModel = require('../models/distritoModel');

const DistritoController = {

  // GET /api/distritos?page=1&limit=10&search=
  async getAll(req, res) {
    try {
      const search = (req.query.search || '').trim();
      const page   = Math.max(1, parseInt(req.query.page)  || 1);
      const limit  = Math.max(1, parseInt(req.query.limit) || 10);
      const offset = (page - 1) * limit;

      const { rows, total } = await DistritoModel.getAll(search, limit, offset);

      const totalPages = Math.ceil(total / limit);

      res.json({
        success:     true,
        data:        rows,
        pagination: {
          page,
          limit,
          totalRecords: total,
          totalPages,
          hasNext:     page < totalPages,
          hasPrev:     page > 1,
        },
      });
    } catch (err) {
      console.error('[getAll]', err);
      res.status(500).json({ success: false, message: 'Error al obtener los distritos.' });
    }
  },

  // GET /api/distritos/:id
  async getById(req, res) {
    try {
      const distrito = await DistritoModel.getById(req.params.id);
      if (!distrito) {
        return res.status(404).json({ success: false, message: 'Distrito no encontrado.' });
      }
      res.json({ success: true, data: distrito });
    } catch (err) {
      console.error('[getById]', err);
      res.status(500).json({ success: false, message: 'Error al obtener el distrito.' });
    }
  },

  // POST /api/distritos
  async create(req, res) {
    try {
      const { nom_dis, cod_postal, supervision, poblacion } = req.body;

      if (!nom_dis || !cod_postal || !supervision || poblacion === undefined) {
        return res.status(400).json({
          success: false,
          message: 'Los campos nom_dis, cod_postal, supervision y poblacion son obligatorios.',
        });
      }

      const insertId = await DistritoModel.create(
        nom_dis.trim(), cod_postal.trim(), supervision.trim(), parseInt(poblacion)
      );

      res.status(201).json({
        success: true,
        message: 'Distrito creado correctamente.',
        data:    { id_dis: insertId, nom_dis, cod_postal, supervision, poblacion },
      });
    } catch (err) {
      console.error('[create]', err);
      res.status(500).json({ success: false, message: 'Error al crear el distrito.' });
    }
  },

  // PUT /api/distritos/:id
  async update(req, res) {
    try {
      const { nom_dis, cod_postal, supervision, poblacion } = req.body;
      const { id } = req.params;

      if (!nom_dis || !cod_postal || !supervision || poblacion === undefined) {
        return res.status(400).json({
          success: false,
          message: 'Los campos nom_dis, cod_postal, supervision y poblacion son obligatorios.',
        });
      }

      const affected = await DistritoModel.update(
        id, nom_dis.trim(), cod_postal.trim(), supervision.trim(), parseInt(poblacion)
      );
      if (!affected) {
        return res.status(404).json({ success: false, message: 'Distrito no encontrado.' });
      }

      res.json({ success: true, message: 'Distrito actualizado correctamente.' });
    } catch (err) {
      console.error('[update]', err);
      res.status(500).json({ success: false, message: 'Error al actualizar el distrito.' });
    }
  },

  // DELETE /api/distritos/:id
  async delete(req, res) {
    try {
      const affected = await DistritoModel.delete(req.params.id);
      if (!affected) {
        return res.status(404).json({ success: false, message: 'Distrito no encontrado.' });
      }
      res.json({ success: true, message: 'Distrito eliminado correctamente.' });
    } catch (err) {
      console.error('[delete]', err);
      res.status(500).json({ success: false, message: 'Error al eliminar el distrito.' });
    }
  },
};

module.exports = DistritoController;
