// routes/distritoRoutes.js
// Rutas RESTful para el recurso "distritos"

const express    = require('express');
const router     = express.Router();
const controller = require('../controllers/distritoController');

// ┌─────────────────────────────────────────────────────────┐
// │  Endpoint            │ Método │ Acción                  │
// ├─────────────────────────────────────────────────────────┤
// │ /api/distritos       │ GET    │ Listar (paginado+buscar) │
// │ /api/distritos/:id   │ GET    │ Obtener por ID           │
// │ /api/distritos       │ POST   │ Crear nuevo              │
// │ /api/distritos/:id   │ PUT    │ Actualizar               │
// │ /api/distritos/:id   │ DELETE │ Eliminar                 │
// └─────────────────────────────────────────────────────────┘

router.get   ('/',    controller.getAll);
router.get   ('/:id', controller.getById);
router.post  ('/',    controller.create);
router.put   ('/:id', controller.update);
router.delete('/:id', controller.delete);

module.exports = router;
