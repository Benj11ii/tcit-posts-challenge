# Challenge TCIT – Gestión de Posts
 
Aplicación Full Stack para crear, listar, filtrar localmente y eliminar posts, construida con **React + Redux**, **Node.js + Express** y **PostgreSQL**.
 
## Stack tecnológico
 
- **Frontend:** TypeScript · React 18 · Redux Toolkit · Vite
- **Backend:** TypeScript · Node.js · Express · `pg`
- **Base de datos:** PostgreSQL 16 (Docker Compose)
 
---
 
## Requisitos previos
 
- **Docker y Docker Compose** (recomendado para levantar PostgreSQL en cualquier sistema) o **PostgreSQL** instalado localmente.
- **Node.js** (v18+) y **npm**.
 
---
 
## Cómo levantar el proyecto
 
### 1. Base de datos (puerto `5432` / `localhost:5432`)
 
```bash
docker compose up -d
```
 
> Si prefieres usar PostgreSQL local sin Docker, crea una base llamada `posts_db` y ajusta `DATABASE_URL` en `backend/.env`. El backend creará la tabla automáticamente al iniciar.
 
### 2. Backend (`http://localhost:3001`)
 
```bash
cd backend
cp .env.example .env   # En Windows CMD/PowerShell: copy .env.example .env
npm install
npm run dev
```
 
### 3. Frontend (`http://localhost:5173`)
 
En otra terminal:
 
```bash
cd frontend
npm install
npm run dev
```
 
Luego abre `http://localhost:5173` en tu navegador.
 
---
 
## Endpoints de la API (JSON en camelCase)
 
| Método | Ruta | Body / Params | Respuesta |
|--------|------|---------------|-----------|
| GET | `/api/health` | — | `200` `{ status: "ok" }` |
| GET | `/api/posts` | — | `200` Lista completa de posts |
| POST | `/api/posts` | `{ nombre, descripcion }` | `201` Post creado (`400` si es inválido) |
| DELETE | `/api/posts/:id` | `:id` numérico | `200` Post eliminado (`400` / `404` si falla) |
 
Ejemplo de un Post retornado:
 
```json
{
  "id": 1,
  "nombre": "Post 1",
  "descripcion": "Descripción de prueba",
  "createdAt": "2026-12-03T03:45:01.543Z"
}
```
 
---
 
## Decisiones de diseño
 
- **Un solo `GET /api/posts` por carga de vista:** El thunk `fetchPosts` usa `condition` para ejecutarse únicamente cuando `status === "idle"`, bloqueando llamadas duplicadas (incluso bajo `React.StrictMode` en desarrollo).
 
- **Crear y eliminar sin volver a listar:** El backend utiliza `INSERT ... RETURNING` y `DELETE ... RETURNING` para devolver el post afectado. Redux actualiza `items` en memoria (`push` al crear, `filter` al eliminar) sin hacer un nuevo `GET`.
 
- **Filtro local sin alterar los datos originales:** El store separa la lista completa (`items`) del texto de búsqueda (`filter`). El selector `selectFilteredPosts` calcula los resultados visibles (insensible a mayúsculas y tildes); al limpiar el filtro, reaparecen todos los posts sin consultar al servidor.
 
- **Control de peticiones en curso (`deletingIds`):** Al eliminar un post, su id se registra temporalmente en `deletingIds` para deshabilitar el botón Eliminar mientras responde el backend y evitar dobles peticiones.

- **Convenciones y seguridad:** Columnas SQL en `snake_case` y respuestas JSON/TS en `camelCase` (`created_at AS "createdAt"`). Consultas parametrizadas (`$1`, `$2`) contra inyección SQL y validaciones de campos en servidor.
 
