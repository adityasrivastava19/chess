# Real-Time Chess Application

A full-stack chess application with user authentication, real-time multiplayer matchmaking, Stockfish bot play, and server-side move validation.

## Features

- User signup and login over HTTP with bcrypt password hashing and JWT authentication
- Input validation with Zod and rate limiting with `express-rate-limit`
- PostgreSQL persistence using Prisma ORM
- Token-protected WebSocket connections sharing port `8080` with the HTTP server
- Real-time two-player matchmaking and gameplay
- Single-player mode against Stockfish API with a local `chess.js` fallback move generator
- Client-side and server-side move validation using `chess.js`
- Docker and Nginx setup for production builds

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS, `chess.js`, `react-router-dom`, `lucide-react`
- **Backend**: Node.js, TypeScript, Express 5, WebSocket (`ws`), `chess.js`, `bcrypt`, `jsonwebtoken`, `zod`, `express-rate-limit`
- **Database**: PostgreSQL, Prisma ORM 7 (`@prisma/adapter-pg`)
- **Deployment**: Docker, Docker Compose, Nginx

## Project Structure

```text
.
├── frontend/                   # React + Vite client application
├── wsbackend/                  # Express HTTP auth + WebSocket game server
│   ├── prisma/                 # Prisma schema and migrations
│   └── src/
│       ├── httpauth/           # Signup and login handlers
│       ├── httproutes/         # Express route definitions
│       ├── middleware/         # Rate limiter middleware
│       ├── util/               # JWT verification helper
│       ├── Game.ts             # Chess game state, validation, and bot moves
│       ├── Maneger.ts          # User, matchmaking, and game manager
│       ├── Stockfish.ts        # Stockfish API client and fallback move generator
│       ├── index.ts            # Express and WebSocket server entry point
│       ├── messages.ts         # WebSocket message type constants
│       └── zod.ts              # Request validation schema
├── Dockerfile                  # Multi-stage Docker build
├── docker-compose.yml          # Docker Compose configuration
├── nginx.conf                  # Nginx config for static assets and WS proxying
├── package.json                # Root workspace scripts
└── start.sh                    # Container startup script
```

## Environment Variables

Create `wsbackend/.env` with the following variables:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/chess"
JWT_SECRET="your-secret-key"
```

Note: Make sure the key is spelled `JWT_SECRET` exactly. The HTTP auth handlers and WebSocket token verifier both depend on it.

## Getting Started

### Prerequisites

- Node.js (v20 or later recommended)
- npm
- PostgreSQL database
- Docker and Docker Compose (optional)

### Local Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/adityasrivastava19/chess.git
   cd chess
   ```

2. Install dependencies:
   ```bash
   cd frontend
   npm install

   cd ../wsbackend
   npm install
   ```

3. Configure `wsbackend/.env` with `DATABASE_URL` and `JWT_SECRET`.

4. Apply database migrations and generate the Prisma client:
   ```bash
   cd wsbackend
   npx prisma migrate deploy
   npx prisma generate
   ```

5. Start the backend server (from the root directory or `wsbackend`):
   ```bash
   npm run dev:backend
   ```
   The HTTP and WebSocket server listens on port `8080`.

6. Start the frontend in a separate terminal (from the root directory):
   ```bash
   npm run dev:frontend
   ```
   Open `http://localhost:5173`.

### Running with Docker

```bash
docker compose up --build
```

The application is served at `http://localhost:3000`.

## API and WebSocket Flow

The HTTP server and WebSocket server share port `8080`. A client first authenticates over HTTP to receive a JWT, then opens a new WebSocket connection with that token.

### HTTP Endpoints

Both auth endpoints are rate-limited to 10 requests per 15 minutes.

**Signup** - `POST /`

Request body:
```json
{
  "username": "player1",
  "email": "player1@example.com",
  "password": "Password@1"
}
```
Password must be at least 5 characters and include an uppercase letter, a lowercase letter, a number, and a special character.

Response: `200 OK`
```json
{
  "message": "singed up ",
  "token": "<JWT>"
}
```

**Login** - `POST /login`

Request body:
```json
{
  "username": "player1",
  "password": "Password@1"
}
```

Response: `200 OK`
```json
{
  "message": "loged in",
  "token": "<JWT>"
}
```

### WebSocket Connection

Connect with the JWT from signup or login (without quotes around the token):

```text
ws://localhost:8080?token=<JWT>
```

Connections with a missing or invalid token are closed with code `1008`.

### WebSocket Messages

**Client to Server**

Start a two-player game:
```json
{ "type": "init_game" }
```

Start a game against the bot:
```json
{ "type": "init_game_vs_bot" }
```

Make a move (`promotion` is optional):
```json
{
  "type": "move",
  "payload": {
    "from": "e2",
    "to": "e4"
  }
}
```

**Server to Client**

Waiting for opponent:
```json
{ "type": "searching", "payload": "Searching for opponent..." }
```

Game started:
```json
{ "type": "init_game", "payload": { "color": "white" } }
```

Move update:
```json
{ "type": "move", "payload": { "from": "e7", "to": "e5" } }
```

Game over:
```json
{ "type": "game_over", "payload": { "winner": "white" } }
```

## Available Scripts

From the root directory:

- `npm run dev:frontend`: Starts the Vite development server.
- `npm run dev:backend`: Compiles TypeScript and starts the backend server.
- `npm run build`: Builds both the frontend and backend.
- `npm start`: Starts the compiled backend server.

## License

This project is open-source.
