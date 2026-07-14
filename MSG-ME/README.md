# Vedaz Chat Engine

This repository contains a production-ready full-stack chat application with:

- React + Vite frontend
- Express + Socket.io backend
- MongoDB persistence via Mongoose
- Real-time chat broadcasting with typing indicators
- Cosmic dark UI theme and responsive layout

## Run locally

### Backend

1. Navigate into the backend folder:

```bash
cd backend
```

2. Install backend dependencies:

```bash
npm install
```

3. Copy the example environment file and update your MongoDB URI:

```bash
copy .env.example .env
```

4. Start the backend server:

```bash
npm run dev
```

The backend will listen on `http://localhost:5000` by default.

### Frontend

1. In the root folder, install frontend dependencies:

```bash
npm install
```

2. Start the Vite development server:

```bash
npm run dev
```

3. Open the URL shown in the terminal (usually `http://localhost:5173`).

## Available scripts

- `npm run dev` - starts the frontend development server
- `npm run build` - builds the frontend for production
- `npm run preview` - previews the built frontend
- `npm run dev:backend` - starts the backend from the root folder

## Notes

- The backend uses `FRONTEND_URL=http://localhost:5173` for CORS by default.
- The frontend uses `VITE_BACKEND_URL=http://localhost:5000` when no custom env is provided.
