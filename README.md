# ANIME TRACKER

App fullstack para buscar y guardar tus animes favoritos.

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS + React Router
- **Backend**: Express.js + Node.js
- **Database**: MongoDB
- **API Externa**: [Jikan API v4](https://api.jikan.moe/v4)

## Setup

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# Editar .env con tu MONGO_URI y JWT_SECRET
npm run dev
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## Variables de entorno (backend/.env)

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/anime-tracker
JWT_SECRET=tu_clave_super_secreta
```
