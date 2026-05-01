// server.js
// Punto de entrada del servidor Express

require('dotenv').config();

const express         = require('express');
const cors            = require('cors');
const distritoRoutes  = require('./routes/distritoRoutes');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middlewares ──────────────────────────────────────────────
app.use(cors());                        // Permite peticiones del frontend (Vite: 5173)
app.use(express.json());                // Parsea body JSON
app.use(express.urlencoded({ extended: true }));

// ── Rutas ────────────────────────────────────────────────────
app.use('/api/distritos', distritoRoutes);

// Ruta raíz de salud
app.get('/', (req, res) => {
  res.json({ message: '🟢 API Distritos corriendo correctamente.' });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Endpoint no encontrado.' });
});

// ── Inicio del servidor ──────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀  Servidor corriendo en http://localhost:${PORT}`);
});
