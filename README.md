<<<<<<< HEAD
# Level 1 MERN Stack

A beginner-friendly, cleanly structured baseline MERN stack (React + Vite frontend and Node.js + Express.js backend) configured with `concurrently`, `nodemon`, environment variable templates, and a Vite development proxy.

## Features

- **Sibling Client & Server Architecture**: Clean separation between `client/` (React + Vite) and `server/` (Node.js + Express) using ES Modules (`import`/`export`).
- **Unified Development Workflow**: Run both frontend and backend simultaneously from the root directory with `concurrently`.
- **Vite Development Proxy**: Seamlessly forwards `/api` requests from `http://localhost:5173` to `http://localhost:8000` without hardcoding backend URLs in React components.
- **Developer Dashboard UI**:
  - Frontend online status indicator
  - Live backend connection status indicator
  - Formatted API response viewer with HTTP status code and latency
  - Interactive **Check Backend Connection** button with loading state and clear error handling
- **Environment Variable Templates**: `.env.example` files for both client and server without committing secrets.

## Technology Stack

### Frontend
- React.js (`react`, `react-dom`)
- Vite (`vite`, `@vitejs/plugin-react`)
- JavaScript (ES Modules)
- CSS

### Backend
- Node.js
- Express.js (`express`)
- CORS (`cors`) & Environment config (`dotenv`)
- JavaScript (ES Modules)

### Development Tools
- npm
- `concurrently`
- `nodemon`
- Git & GitHub

## Folder Structure

```text
level-1-mern-project/
├── client/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── ApiResponsePanel.jsx
│   │   │   └── StatusCard.jsx
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── src/
│   │   ├── controllers/
│   │   │   └── api.controller.js
│   │   ├── routes/
│   │   │   └── api.routes.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
├── .gitignore
├── package.json
└── README.md
```

## Prerequisites

Make sure you have the following installed on your machine:

- **Node.js** (v18 or higher recommended)
- **npm** (comes bundled with Node.js)
- **Git**

Verify your installations:

```bash
node -v
npm -v
git --version
```

## Installation Instructions

Clone or download the repository, then run `npm install` from the root directory. The root `postinstall` script automatically installs dependencies for `client/` and `server/` as well:

```bash
npm install
```

*(Alternatively, you can install each folder manually: `npm --prefix client install && npm --prefix server install`.)*

## Environment Setup

Both `client/` and `server/` include `.env.example` files and work out of the box with sensible defaults. To customize environment variables locally, copy the example files into `.env` (which is ignored by Git):

### Frontend (`client/.env`)

Copy `client/.env.example` to `client/.env`:

```env
VITE_API_URL=/api
```

> **Security Note:** Never store private API keys or secrets in `VITE_*` variables because Vite embeds them into the public browser bundle.

### Backend (`server/.env`)

Copy `server/.env.example` to `server/.env`:

```env
PORT=8000
CLIENT_URL=http://localhost:5173
```

## How to Run the Complete Project

From the **root** directory (`level-1-mern-project/`), start both the React frontend and Express backend simultaneously using `concurrently`:

```bash
npm run dev
```

Once running:
- **Frontend (Vite + React):** `http://localhost:5173`
- **Backend (Express API):** `http://localhost:8000`
- **Proxied Health Check (via Frontend):** `http://localhost:5173/api/health`

## How to Run Frontend and Backend Separately

If you prefer running each service in its own terminal:

### Run Backend Only

```bash
cd server
npm run dev
```

Or from the root directory:

```bash
npm run dev:server
```

### Run Frontend Only

```bash
cd client
npm run dev
```

Or from the root directory:

```bash
npm run dev:client
```

## API Endpoint Documentation

### `GET /api`
Returns a welcome message and available API endpoints.

**Example Response (`200 OK`):**

```json
{
  "success": true,
  "message": "Welcome to the Level 1 MERN Stack API",
  "endpoints": {
    "welcome": "GET /api",
    "health": "GET /api/health"
  }
}
```

### `GET /api/health`
Returns the backend health status and current server timestamp.

**Example Response (`200 OK`):**

```json
{
  "success": true,
  "message": "Backend is running successfully",
  "timestamp": "2026-12-09T09:16:00.000Z"
}
```

### Error Responses

Unmatched `/api/*` routes return `404 Not Found`:

```json
{
  "success": false,
  "message": "Route not found: GET /api/unknown"
}
```

## GitHub Upload Instructions

1. Create a new empty repository on GitHub (do **not** initialize it with a README or `.gitignore`, since those already exist locally).
2. Initialize Git and push your local project from the root directory:

```bash
git init
git add .
git status
git commit -m "feat: initial Level 1 MERN stack setup with concurrently and Vite proxy"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

> Before committing, verify with `git status` that `node_modules/` and `.env` files are **not** staged.
=======
# MERN-1-project
>>>>>>> f6286242c423cb5db736ff2afcbe70f9b8f895c6
