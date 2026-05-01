# 🗺️ CRUD Full-Stack MVC — Gestión de Distritos
### Node.js + Express + MySQL2 + Vite Vanilla JS

---

## 📁 Estructura del Proyecto

```
proyecto_distritos/
│
├── database/
│   └── ventas_db.sql          ← Script SQL (crear tabla + 30 registros)
│
├── backend/
│   ├── config/
│   │   └── db.js              ← Conexión MySQL (Pool de conexiones)
│   ├── models/
│   │   └── distritoModel.js   ← Consultas SQL con mysql2/promise
│   ├── controllers/
│   │   └── distritoController.js ← Lógica de negocio + paginación
│   ├── routes/
│   │   └── distritoRoutes.js  ← Endpoints RESTful
│   ├── .env                   ← Variables de entorno (DB, PORT)
│   ├── package.json
│   └── server.js              ← Punto de entrada Express
│
└── frontend/
    ├── src/
    │   ├── api.js             ← Capa fetch → API REST
    │   ├── main.js            ← Lógica de index.html
    │   └── nuevo.js           ← Lógica de nuevo.html
    ├── index.html             ← Grilla + buscador + paginación
    ├── nuevo.html             ← Formulario de registro
    └── package.json           ← Vite
```

---

## ⚙️ Configuración de la Base de Datos

1. Accede a tu cliente MySQL (MySQL Workbench, DBeaver, o terminal).
2. Ejecuta el script:

```sql
SOURCE /ruta/al/archivo/database/ventas_db.sql;
-- o copia y pega el contenido del archivo en tu cliente SQL
```

Esto creará la base de datos `ventas_db`, la tabla `distritos` y 30 registros de prueba.

---

## 🔧 Configuración del Backend

### 1. Editar variables de entorno

Abre `backend/.env` y ajusta los datos de conexión:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=tu_password_real
DB_NAME=ventas_db
```

### 2. Instalar dependencias

```bash
cd backend
npm install
```

### 3. Ejecutar el servidor

```bash
# Modo producción
npm start

# Modo desarrollo (auto-reload con nodemon)
npm run dev
```

El servidor quedará corriendo en: **http://localhost:3000**

---

## 🎨 Configuración del Frontend

### 1. Instalar dependencias

```bash
cd frontend
npm install
```

### 2. Ejecutar servidor de desarrollo Vite

```bash
npm run dev
```

El frontend quedará disponible en: **http://localhost:5173**

---

## 🌐 Endpoints de la API

| Método | Endpoint                     | Descripción                          |
|--------|------------------------------|--------------------------------------|
| GET    | `/api/distritos`             | Listar distritos (paginado + búsqueda) |
| GET    | `/api/distritos/:id`         | Obtener un distrito por ID           |
| POST   | `/api/distritos`             | Crear un nuevo distrito              |
| PUT    | `/api/distritos/:id`         | Actualizar un distrito               |
| DELETE | `/api/distritos/:id`         | Eliminar un distrito                 |

### Parámetros de Query (GET /api/distritos)

| Parámetro | Tipo   | Default | Descripción                        |
|-----------|--------|---------|------------------------------------|
| `page`    | number | 1       | Número de página                   |
| `limit`   | number | 10      | Registros por página               |
| `search`  | string | ''      | Filtro por ID, nombre o cod. postal |

### Ejemplo de respuesta GET

```json
{
  "success": true,
  "data": [
    { "id_dis": 1, "nom_dis": "Miraflores", "cod_postal": "LIM01" }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalRecords": 30,
    "totalPages": 3,
    "hasNext": true,
    "hasPrev": false
  }
}
```

---

## 🚀 Flujo de Desarrollo Completo

```bash
# Terminal 1 — Backend
cd proyecto_distritos/backend
npm install
npm run dev

# Terminal 2 — Frontend
cd proyecto_distritos/frontend
npm install
npm run dev
```

Luego abre el navegador en **http://localhost:5173**

---

## ✅ Funcionalidades Implementadas

- [x] **Listar** distritos con grilla dinámica
- [x] **Paginación** con navegación por páginas y conteo total
- [x] **Buscador multicriterio** (ID, nombre, código postal) con debounce
- [x] **Crear** distrito (nuevo.html con validación y redirección)
- [x] **Editar** distrito (modal inline)
- [x] **Eliminar** distrito (confirmación + actualización automática)
- [x] **Notificaciones toast** para todas las operaciones
- [x] **Arquitectura MVC** pura en el backend (Modelo / Controlador / Rutas)
- [x] **Pool de conexiones** MySQL con gestión de errores
- [x] **CORS** habilitado para comunicación Frontend ↔ Backend
