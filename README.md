# Pagina-web-

Página constructora de Matías

Este repositorio contiene un proyecto web dividido en dos carpetas principales: `backend` y `frontend`.

Estructura recomendada

- backend/
  - src/
    - controllers/
    - models/
    - routes/
    - config/
    - middlewares/
    - utils/
    - index.js (o app.js)
  - .env
  - package.json

- frontend/
  - public/
  - src/
    - components/
    - pages/
    - services/ (axios calls)
    - hooks/
    - styles/
    - App.jsx
    - main.jsx (o index.js)
  - package.json

Pasos rápidos para configurar el proyecto (desde la raíz)

1. Clonar el repositorio

```bash
git clone https://github.com/huarancamatias4-collab/Pagina-web-.git
cd Pagina-web-
```

2. Backend (Node.js + Express + MongoDB)

```bash
cd backend
npm init -y
npm install express mongoose dotenv cors bcrypt jsonwebtoken
npm install -D nodemon
```

Archivo .env (ejemplo)

```
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/mi_bd?retryWrites=true&w=majority
PORT=5000
JWT_SECRET=tu_secreto_jwt
```

package.json (scripts recomendados)

```json
"scripts": {
  "start": "node src/index.js",
  "dev": "nodemon src/index.js"
}
```

Iniciar backend:

```bash
npm run dev
```

3. Frontend (React)

Puedes usar Create React App o Vite. Ejemplo con Vite:

```bash
cd ../
cd frontend
npm create vite@latest . -- --template react
npm install
npm install axios react-router-dom
```

package.json (scripts)

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview"
}
```

Iniciar frontend:

```bash
npm run dev
```

4. Desarrollo simultáneo (opcional)

En la raíz puedes añadir un `package.json` con `concurrently` para levantar ambos servicios a la vez:

```bash
npm init -y
npm install -D concurrently
```

```json
"scripts": {
  "start:all": "concurrently \"npm --prefix backend run dev\" \"npm --prefix frontend run dev\""
}
```

Buenas prácticas y notas

- Añade `.gitignore` en cada carpeta (node_modules, .env, dist/build, .env.local, etc.).
- Mantén las variables sensibles fuera del repositorio (.env). Usa servicios como dotenv o secretos del host en producción.
- Para la API, estructura rutas por recursos y usa controllers y modelos con Mongoose.
- Implementa manejo de errores centralizado y validación (p. ej. celebrate/joi o express-validator).
- Para producción, considera desplegar el backend en un servicio (Heroku, Render, Railway, DigitalOcean) y el frontend en Vercel, Netlify, o servir los archivos estáticos desde el backend.

Si quieres, puedo:
- Crear la estructura inicial (carpetas y archivos) en este repositorio.
- Añadir ejemplos mínimos de `src/index.js` (backend) y `src/main.jsx` (frontend) para arrancar rápido.
- Añadir `.gitignore` y ejemplos de `.env.example`.

Indica cuál de estas tareas quieres que haga y procedo a implementarlas en el repositorio.