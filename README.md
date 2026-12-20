# Real-Time Chess Application

A full-stack, real-time multiplayer chess application featuring live matchmaking, move validation, Stockfish AI integration, and a modern responsive interface.

---

## 🚀 Features

- **♟️ Real-Time Multiplayer**: Instant matchmaking and live gameplay powered by WebSockets.
- **🤖 Play vs Stockfish AI**: Challenge an AI opponent with engine integration.
- **🎨 Modern UI/UX**: Built with React 19, Vite, Tailwind CSS, and Lucide icons.
- **🔒 Move Validation**: Server-side and client-side move validation using `chess.js`.
- **🐳 Dockerized Deployment**: Multi-stage Docker setup with Nginx reverse proxy for production environments.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS, `chess.js`, `react-router-dom`
- **Backend**: Node.js, TypeScript, WebSocket (`ws`), `chess.js`, Stockfish engine integration
- **DevOps & Hosting**: Docker, Docker Compose, Nginx

---

## 📁 Repository Structure

```text
.
├── frontend/             # React + Vite client application
├── wsbackend/            # Node.js + WebSocket server & game logic
├── Dockerfile            # Multi-stage Docker container build
├── docker-compose.yml    # Docker Compose setup for local production testing
├── nginx.conf            # Nginx configuration for static assets & WS proxying
├── package.json          # Root scripts for build and workspace execution
└── start.sh              # Container startup script (Nginx + Backend)
```

---

## 🚦 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v20 or later recommended)
- `npm` (comes with Node.js)
- [Docker](https://www.docker.com/) & Docker Compose *(optional, for containerized run)*

---

### Local Development Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/adityasrivastava19/chess.git
   cd chess
   ```

2. **Install dependencies**:
   ```bash
   # Install frontend dependencies
   cd frontend
   npm install

   # Install backend dependencies
   cd ../wsbackend
   npm install
   ```

3. **Start the backend server**:
   ```bash
   # From root or wsbackend folder
   npm run dev:backend
   ```
   *The WebSocket server runs on port 8080 by default.*

4. **Start the frontend application**:
   ```bash
   # In a new terminal window
   npm run dev:frontend
   ```
   *Open your browser and navigate to `http://localhost:5173` (or the URL provided by Vite).*

---

### Running with Docker

To run the complete production build using Docker Compose:

```bash
docker compose up --build
```

Access the application at `http://localhost:3000`.

---

## 📜 Available Scripts

From the root directory:

- `npm run dev:frontend`: Starts the frontend development server.
- `npm run dev:backend`: Compiles and starts the WebSocket backend server.
- `npm run build`: Builds both frontend and backend for production.
- `npm start`: Starts the compiled backend bundle.

---

## 📄 License

This project is open-source.
