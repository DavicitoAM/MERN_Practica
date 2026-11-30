# La Cafe (Cola de Cafe) -- Proyecto MERN

Sistema practico de pedidos de cafe para oficina construido con el stack **MERN** (MongoDB, Express, React y Node.js).
Alguien abre una ronda indicando a donde va, comparte el codigo, los demas suman sus pedidos y al cerrar la ronda se genera un resumen listo para comprar.

---

## Requisitos previos

Antes de empezar, asegurate de tener instalado:

- **Node.js** 18 o superior (`node -v`)
- **npm** (`npm -v`)
- **MongoDB** corriendo localmente en el puerto `27017` (puedes instalar [MongoDB Community Server](https://www.mongodb.com/try/download/community) y [MongoDB Compass](https://www.mongodb.com/products/tools/compass) para ver los datos visualmente)
- **Git**

---

## Instalacion y ejecucion paso a paso

### 1. Clonar el repositorio

```bash
git clone https://github.com/DavicitoAM/MERN_Practica.git
cd MERN_Practica
```

### 2. Configurar variables de entorno del Backend

Dentro de la carpeta `server/`, crea un archivo llamado `.env` (puedes copiar el de ejemplo):

```bash
# En Windows (PowerShell)
Copy-Item server\.env.example server\.env

# En Linux / macOS
cp server/.env.example server/.env
```

Contenido de `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/cola-de-cafe
```

### 3. Instalar dependencias y levantar el Backend (Terminal 1)

```bash
cd server
npm install
npm run dev
```

Si todo esta correcto, veras en consola:

```text
Servidor corriendo en http://localhost:5000
Conectado a MongoDB
```

> Nota: Si aparece un error de conexion a MongoDB, verifica que el servicio de MongoDB este iniciado en tu equipo.

### 4. Instalar dependencias y levantar el Frontend (Terminal 2)

Abre una **segunda terminal** en la raiz del proyecto:

```bash
cd client
npm install
npm run dev
```

Vite iniciara el servidor de desarrollo en:

```text
http://localhost:5173
```

Abre esa URL en tu navegador. Todas las peticiones a `/api/*` se redirigen automaticamente al backend (`http://localhost:5000`) mediante el proxy configurado en `client/vite.config.js`.

---

## Donde ver los datos en MongoDB

La aplicacion se conecta a la base de datos **`cola-de-cafe`** en `mongodb://localhost:27017/cola-de-cafe`.
Mongoose crea automaticamente dos colecciones en cuanto guardas el primer registro:

- **`rounds`**: guarda cada ronda abierta/cerrada (`creatorName`, `place`, `status`, `code`, `createdAt`).
- **`orders`**: guarda cada pedido vinculado a su ronda por `ObjectId` (`round`, `personName`, `drink`, `size`, `notes`, `createdAt`).

### Opcion A: Con MongoDB Compass (interfaz visual)
1. Abre **MongoDB Compass**.
2. Conectate a `mongodb://localhost:27017`.
3. En el panel izquierdo selecciona la base de datos **`cola-de-cafe`**.
4. Haz clic en las colecciones **`rounds`** u **`orders`** para ver los documentos en tiempo real.

### Opcion B: Desde terminal con `mongosh`
```bash
mongosh
use cola-de-cafe
db.rounds.find().pretty()
db.orders.find().pretty()
```

---

## Endpoints principales de la API

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| `POST` | `/api/rounds` | Crea una ronda nueva y genera un codigo |
| `GET` | `/api/rounds` | Lista las rondas con estado `open` |
| `GET` | `/api/rounds/:code` | Obtiene una ronda y sus pedidos |
| `PATCH` | `/api/rounds/:code/close` | Cierra la ronda |
| `GET` | `/api/rounds/:code/summary` | Devuelve el resumen agrupado por bebida |
| `POST` | `/api/rounds/:code/orders` | Agrega un pedido a una ronda abierta |
| `DELETE` | `/api/orders/:id` | Elimina un pedido |

---

## Estructura del proyecto

```text
cola-de-cafe/
├── server/                 # Backend (Node.js + Express + Mongoose)
│   ├── models/
│   │   ├── Round.js        # Schema de ronda
│   │   └── Order.js        # Schema de pedido
│   ├── routes/
│   │   ├── rounds.js       # Rutas de rondas y resumen
│   │   └── orders.js       # Rutas de pedidos
│   ├── .env.example        # Plantilla de variables de entorno
│   ├── package.json
│   └── server.js           # Punto de entrada y conexion a MongoDB
└── client/                 # Frontend (React + Vite)
    ├── src/
    │   ├── assets/         # Logo de La Cafe
    │   ├── components/     # Componentes de UI (Header, Forms, List, Summary)
    │   ├── pages/          # HomePage y RoundPage
    │   ├── services/       # Llamadas fetch hacia /api
    │   ├── App.jsx
    │   └── App.css
    ├── package.json
    └── vite.config.js      # Configuracion de proxy hacia :5000
```
