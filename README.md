# Sistema de Gestión de Flota - BiciTaxi Baz

**MVP para la base de Tlalnepantla de Baz**

Este proyecto implementa un sistema profesional para la gestión operativa de bicitaxis, diseñado como un MVP para eliminar la latencia de datos y optimizar la administración de flota en tiempo real. El objetivo es ofrecer una plataforma robusta, reactiva y segura, alineada con estándares de ingeniería y portafolio profesional.

---

## Características Principales

- **Panel de métricas reactivo**: Visualización instantánea del estado de la flota y operaciones clave.
- **Operaciones CRUD en línea**: Alta velocidad, sin recarga de página, para crear, editar y eliminar bicitaxis.
- **Motor de búsqueda**: Filtros y búsqueda instantánea sobre la tabla de unidades.
- **Notificaciones tipo Toasts**: Retroalimentación visual inmediata para acciones del usuario.
- **Diseño UI de alta densidad**: Interfaz compacta y profesional, siguiendo un sistema de diseño industrial.

---

## Arquitectura y Stack Tecnológico

- **Separación de responsabilidades**: Arquitectura Cliente-Servidor. El backend sigue el patrón MVC (Model-View-Controller).
- **Backend**: Node.js + Express, estructurado en controladores, rutas y configuración de base de datos.
- **Base de datos**: MySQL 8.0, con inicialización automática vía Docker.
- **Frontend**: HTML5, CSS3 (Tailwind), y JavaScript Vanilla para máxima velocidad y control del DOM.
- **Contenedores**: Docker y Docker Compose para despliegue reproducible y seguro.

---

## Flujo de Datos del Sistema

```
[ Interfaz ] <-- JSON --> [ API REST ] <-- SQL --> [ Base de Datos ]
```

**Ciclo de vida de una operación:**
1. **Interacción**: El usuario interactúa con la UI (formulario, botón, filtro).
2. **Petición Fetch**: El frontend envía/recibe datos en formato JSON mediante fetch a la API REST.
3. **Persistencia**: El backend ejecuta sentencias SQL preparadas usando un pool de conexiones para máxima eficiencia y seguridad.
4. **Reactividad**: El DOM se actualiza dinámicamente, reflejando los cambios sin recargar la página.

---

## Decisiones Técnicas de Ingeniería

- **JavaScript Vanilla**: Se prioriza el uso directo de JS para evitar dependencias innecesarias y maximizar el control sobre la reactividad y el rendimiento.
- **Semántica estricta de colores**: Los estados de los bicitaxis se representan con clases reales de Tailwind:
  - `bg-tertiary` para **Activo**
  - `bg-error` para **Alerta**
  - `bg-warning` para **En Taller**
  - `bg-outline-variant` para **Inactivo**
- **Connection Pool en MySQL**: Se utiliza un pool de conexiones para evitar cuellos de botella y mejorar la escalabilidad bajo carga concurrente.
- **Seguridad en Docker**:
  - Uso de redes virtuales aisladas para evitar exposición innecesaria de servicios.
  - El contenedor de la app corre bajo un usuario sin privilegios (`node`) para minimizar riesgos.

---

## Estructura del Proyecto

La estructura está diseñada para máxima modularidad y claridad, separando backend y frontend:

```
ProyectoFinal/
├── app.js
├── docker-compose.yml
├── dockerfile
├── package.json
├── files/
│   └── db.sql
├── public/           # Frontend (HTML, JS, CSS)
│   ├── index.html
│   └── frontend.js
├── referencias/
│   └── DESIGN.md
└── src/              # Backend (Node.js, Express)
    ├── config/
    │   └── db.js
    ├── controllers/
    │   └── bicitaxiController.js
    └── routes/
        └── bicitaxiRoutes.js
```

---

## Guía de Instalación y Despliegue con Docker

### Requisitos
- Docker y Docker Compose instalados
- Puerto 3000 (app) y 3307 (MySQL) disponibles

### Pasos
1. **Clonar el repositorio:**
   ```bash
   git clone [https://github.com/AriadnaMichelle8/ProyectoFinal.git](https://github.com/AriadnaMichelle8/ProyectoFinal.git)
   cd ProyectoFinal
   ```
2. **Configurar variables de entorno:**
   - Crear un archivo `.env` en la raíz con:
     ```env
     DB_HOST=db
     DB_USER=root
     DB_PASSWORD=tu_password_segura
     DB_NAME=bicitaxis_db
     DB_PORT=3307
     ```
3. **Construir y levantar los servicios:**
   ```bash
   docker compose up --build -d
   ```
   **levantar los servicios:*
   ```bash
   docker compose
   ```
4. **Acceder a la aplicación:**
   - Navegar a [http://localhost:3000](http://localhost:3000)

### Comandos de mantenimiento
- **Detener servicios:**
  ```bash
  docker compose stop
  ```
- **Eliminar contenedores y volúmenes:**
  ```bash
  docker compose down -v
  ```
- **Ver logs:**
  ```bash
  docker compose logs -f
  ```

---

## Tabla de Endpoints de la API REST

### Tabla de Endpoints de la API REST

| Método | Ruta | Cuerpo (JSON) | Descripción |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/bicitaxis` | - | Obtiene la lista completa de bicitaxis |
| **POST** | `/api/bicitaxis` | `{ "numero_unidad", "codigo_operador", "nombre_chofer", "zona_patrullaje", "estado" }` | Crea un nuevo registro de bicitaxi |
| **PUT** | `/api/bicitaxis/:id` | `{ "numero_unidad", "codigo_operador", "nombre_chofer", "zona_patrullaje", "estado" }` | Actualiza un bicitaxi existente |
| **DELETE** | `/api/bicitaxis/:id` | - | Elimina un bicitaxi por su ID |

**Notas:**
- Todos los endpoints retornan errores en formato `{ error: mensaje }` ante fallos.
- El frontend consume la API usando fetch y actualiza la UI dinámicamente.

---

**Desarrollado como MVP de ingeniería para operaciones de flota urbana.**
