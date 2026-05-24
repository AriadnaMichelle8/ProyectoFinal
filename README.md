# Sistema de Gestión de Flota - BiciTaxi Baz

Sistema de Gestión de Flota para la base de Tlalnepantla de Baz, concebido como un MVP para eliminar la latencia de datos en la operación de vehículos de apoyo urbano. La solución combina un frontend ligero con una API REST in-memory y una base de datos MySQL aislada en Docker, optimizada para operaciones CRUD reactivas.

## Características Principales

- Panel de métricas reactivo y tablero de supervisión de vehículos.
- Operaciones CRUD en línea sin recarga de página usando fetch y DOM dinámico.
- Motor de búsqueda y filtros de estado en el frontend.
- Notificaciones tipo Toast implícitas en la experiencia de usuario para confirmación y errores.
- Diseño UI de alta densidad con componentes compactos y clases Tailwind personalizadas.

## Arquitectura y Stack Tecnológico

La aplicación se organiza con separación de responsabilidades clara entre cliente y servidor:

- Cliente: `public/index.html`, `public/frontend.js`
- Servidor: `app.js`, `src/routes/bicitaxiRoutes.js`, `src/controllers/bicitaxiController.js`, `src/config/db.js`
- Base de datos: MySQL 8.0 inicializada desde `files/db.sql`

Patrón de diseño backend:

- Modelo-Vista-Controlador (MVC) en el servidor Express.
- `src/controllers` contiene la lógica de negocio y manejo de peticiones.
- `src/routes` define las rutas REST expuestas.
- `src/config/db.js` centraliza la conexión con el pool de MySQL.

Stack tecnológico:

- Node.js 18
- Express 5
- MySQL 8.0
- Docker y Docker Compose
- Vanilla JavaScript para el frontend
- Tailwind CSS para estilos y estados UI

## Flujo de Datos del Sistema

```
[ Interfaz ] <-- JSON --> [ API REST ] <-- SQL --> [ Base de Datos ]
```

1. Interacción: el usuario manipula el dashboard desde `public/index.html` y dispara eventos en `public/frontend.js`.
2. Petición Fetch: el frontend solicita datos a `app.js` mediante rutas `/api/bicitaxis`.
3. Persistencia con sentencias preparadas: el controlador usa `pool.query(...)` con parámetros para SELECT, INSERT, UPDATE y DELETE.
4. Reactividad del DOM: tras cada respuesta, el frontend actualiza la tabla y los estados en pantalla sin recargar.

## Decisiones Técnicas de Ingeniería

- Se eligió Vanilla JS sobre frameworks pesados para mantener bajo el tiempo de carga y maximizar la transparencia del flujo de datos.
- Se utiliza semántica de diseño con clases Tailwind reales, orientada a estados operativos: por ejemplo, clases de estados como `bg-tertiary` para Activo, `bg-error` para Alerta y otras variantes de color para reflejar estados de operación.
- Backend con Connection Pool de MySQL (`mysql2/promise`) para evitar cuellos de botella y manejar múltiples solicitudes concurrentes al mismo tiempo.
- Docker asegura aislamiento de servicios con redes virtuales privadas (`bicitaxi_network`) y un contenedor de aplicación que ejecuta Node.js como usuario no privilegiado (`USER node`).
- Integridad de Mutaciones SQL: Se implementó una desestructuración explícita en las operaciones de escritura y borrado (const [resultado] = await pool.query(...)). Al utilizar mysql2/promise, esta práctica es obligatoria para acceder correctamente a la propiedad affectedRows del objeto de resultados, garantizando que el sistema valide el éxito de las transacciones antes de responder al cliente.

## Estructura del Proyecto

El proyecto está separado en capas claras para modularidad y mantenimiento:

- `app.js` - servidor Express principal
- `docker-compose.yml` - despliegue de aplicación y base de datos
- `dockerfile` - imagen del backend
- `package.json` / `package-lock.json` - dependencias y configuración de Node
- `src/config/db.js` - configuración de conexión a MySQL
- `src/controllers/bicitaxiController.js` - lógica CRUD del backend
- `src/routes/bicitaxiRoutes.js` - definiciones de rutas REST
- `public/index.html` - interfaz de usuario
- `public/frontend.js` - lógica de cliente y consumo de API
- `files/db.sql` - esquema inicial y datos de ejemplo

Este árbol mantiene el backend y frontend separados en carpetas limpias para una mejor modularidad y escalabilidad.

## Guía de Instalación y Despliegue con Docker

### Requisitos

- Docker Desktop instalado
- Docker Compose disponible
- Node.js 18+ si se desea ejecutar localmente sin Docker

### Pasos

1. Clonar el repositorio:

```bash
git clone <URL_DEL_PROYECTO>
cd ProyectoFinal
```

2. Crear el archivo `.env` en la raíz con la configuración mínima:

```env
PORT=3000
DB_HOST=db
DB_PORT=3306
DB_NAME=bicitaxis_db
DB_USER=root
DB_PASSWORD=1234567
```

3. Iniciar los contenedores:

```bash
docker compose up --build -d
```

### Comandos de mantenimiento

- Detener los contenedores:

```bash
docker compose stop
```

- Bajar y eliminar volúmenes de datos:

```bash
docker compose down -v
```

- Ver logs del servicio:

```bash
docker compose logs -f
```

## Tabla de Endpoints de la API REST

| Método | Ruta | Cuerpo JSON | Respuesta | Uso desde el frontend |
|---|---|---|---|---|
| GET | `/api/bicitaxis` | - | Lista de todos los bicitaxis | `fetch('/api/bicitaxis')` en `public/frontend.js` para cargar la tabla |
| POST | `/api/bicitaxis` | `{ numero_unidad, codigo_operador, nombre_chofer, zona_patrullaje, estado }` | `{ mensaje, id }` | Crear un nuevo registro desde el formulario modal |
| PUT | `/api/bicitaxis/:id` | `{ numero_unidad, codigo_operador, nombre_chofer, zona_patrullaje, estado }` | `{ mensaje }` | Actualizar un registro existente cuando el usuario edita una fila |
| DELETE | `/api/bicitaxis/:id` | - | `{ mensaje }` | Eliminar registro con confirmación desde la tabla |

---

*Documento técnico generado para respaldar la gestión de la flota de BiciTaxi Baz en un entorno Dockerizado con énfasis en reactividad de datos.*
