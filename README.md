# Respuesta a desafío TCIT

## Stack utilizado

**Frontend:**
- [Vite](https://vite.dev/guide/)
- [React](https://react.dev/learn/installation) + [TypeScript](https://www.typescriptlang.org/download/)
- [React Redux](https://react-redux.js.org/introduction/getting-started)
- [Axios](https://axios-http.com/docs/intro)

**Backend:**
- [NodeJS](https://nodejs.org/en/download)
- [Express](https://expressjs.com/en/starter/installing.html)
- [Jest](https://jestjs.io/docs/getting-started)

**Motor de base de datos:** [Postgres](https://www.postgresql.org/download/)

## Preparación

Para correr la aplicación localmente es necesario tener instalado lo siguiente:
- [Postgres](https://www.postgresql.org/download/)
- [NodeJS v26.15.1](https://nodejs.org/en/download)

Ahora es necesario crear la base de datos que utilizará la aplicación. Esto se puede hacer mediante comandos en la terminal o utilizando [pgAdmin](https://www.pgadmin.org/download/).

Una vez creada la base de datos, debemos completar las variables de entorno. En el backend estas serían, por ejemplo:

`backend/.env.development`

```env
API_PORT=3000

DB_HOST=localhost
DB_NAME=ejemplo
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=tu_contraseña
```

`backend/.env.test`

```env
API_PORT=3000

DB_HOST=localhost
DB_NAME=ejemplo_test # importante que la base de datos de prueba tenga el sufijo _test
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=tu_contraseña
```

`frontend/.env`

```env
VITE_BACKEND_HOST=http://localhost:3000
```

Ahora debemos instalar las dependencias del frontend y el backend. Asumiendo que estamos en el directorio base del proyecto, hacemos:

```bash
cd frontend
npm install
```

```bash
cd backend
npm install
```

## Cómo correr la aplicación

### Frontend

```bash
cd frontend
npm run dev
```

### Backend

```bash
cd backend
npm run dev
```

## Pruebas

Para correr las pruebas disponibles en el backend, hacer:

```bash
cd backend
npm run test
```

Esto creará y poblará una base de datos de pruebas con el nombre definido en `.env.test`; luego correrán las pruebas definidas en `queries.test.ts`.
