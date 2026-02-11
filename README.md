# Todo App — React + Tailwind + MongoDB

Full-stack todo app with JWT auth, per-user todos, and a red-themed UI.

## Tech stack

- **Frontend:** React (Vite), Tailwind CSS, React Router, Context API, Axios
- **Backend:** Node.js, Express, Mongoose, JWT, bcrypt
- **Database:** MongoDB (Atlas)

## Setup

### Backend

```bash
cd server
npm install
```

Create a `server/.env` (or use the existing one) with:

- `MONGODB_URI` — MongoDB connection string
- `DATABASE_NAME` — e.g. `todoai`
- `JWT_SECRET` — secret for signing JWTs
- `PORT` — e.g. `5000`

Start the API:

```bash
npm run dev
```

API runs at `http://localhost:5000`.

### Frontend

```bash
cd client
npm install
npm run dev
```

App runs at `http://localhost:3000` and proxies `/api` to the backend.

## Features

- **Auth:** Register, login, logout, protected routes
- **Todos:** Create, list, toggle complete, edit title, delete
- **UI:** Red theme (gray-900 bg, gray-800 cards, red buttons), responsive layout

## API

- `POST /api/auth/register` — body: `{ email, password }`
- `POST /api/auth/login` — body: `{ email, password }` → returns `{ token, user }`
- `GET /api/auth/me` — protected; returns current user
- `GET /api/todos` — protected; list todos
- `POST /api/todos` — protected; body: `{ title }`
- `PUT /api/todos/:id` — protected; body: `{ title? , completed? }`
- `DELETE /api/todos/:id` — protected

Send JWT in header: `Authorization: Bearer <token>`.
# to-do
