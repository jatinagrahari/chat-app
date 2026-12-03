# ChatApp

A real-time one-on-one chat app built with React, Node.js, Express, Socket.IO, PostgreSQL and Prisma.

I built it to learn WebSockets and Socket.IO properly: how a normal HTTP server is upgraded to a WebSocket connection, how to protect that connection with JWT auth, and how to save chats in a real database with a fully typed backend.

**Author:** Jatin Agrahari · [Portfolio](https://jatinagrahari.com) · [LinkedIn](https://linkedin.com/in/jatinagrahari) · [GitHub repo](https://github.com/jatinagrahari/chat-app)

---

## Features

- Register, login and logout with JWT access and refresh tokens in httpOnly cookies
- Socket connection protected by JWT auth on the handshake
- Real-time one-on-one messaging with Socket.IO
- Messages and chats saved in PostgreSQL
- Chat list with the last message, sorted by latest activity
- Load the message history of a chat
- Search users by name or username, with a 400 ms debounce
- Start a new chat from search (create-or-get chat API, so the same two users never get two chats)
- A new chat shows up in the receiver's sidebar in real time when the first message arrives
- Protected and public routes on the frontend (logged-in users go to `/chat`, others to `/login`)
- Responsive UI: on mobile the chat list and the conversation are shown one at a time

## Tech stack

| Part     | Tools |
| -------- | ----- |
| Backend  | Node.js, Express 5, TypeScript, Socket.IO, PostgreSQL, Prisma 7, JWT (jsonwebtoken), bcrypt, Zod, cookie-parser |
| Frontend | React 19, TypeScript, Vite, Tailwind CSS 4, React Router, React Hook Form, Axios, socket.io-client |

## How it is built

- Full TypeScript on both sides, with typed API responses on the frontend (`ApiResponse<T>`)
- Clean backend folder structure: `routers`, `controllers`, `middlewares`, `sockets`, `utils`, `validators`
- Central error handling with a custom `ApiError` class, an `asyncHandler` wrapper and one error middleware
- Input validation with Zod on register and login
- Passwords hashed with bcrypt; refresh tokens stored in the database as SHA-256 hashes, never in plain text
- Prisma schema split into one file per model, migrations tracked in git
- Socket auth and socket event handlers kept in their own files
- Every user joins a Socket.IO room named after their user id, so a message is sent only to the sender and the receiver

## How a message travels

1. On the chat page the browser opens a Socket.IO connection. The `accessToken` cookie is sent with the handshake.
2. The socket middleware verifies the JWT, loads the user, and puts the socket in a room with the user's id.
3. The sender emits `send-message` with `{ receiverId, content }`.
4. The server finds the chat between the two users (or creates it), saves the message, and updates the chat's `updatedAt`.
5. The server emits `receive-message` to both the sender's room and the receiver's room.
6. Both browsers update the open conversation and the chat list. If the chat is new for the receiver, the chat list is fetched again.

## Project structure

```text
chat-app/
├── backend/
│   ├── prisma/
│   │   ├── models/          # chat, message, tokens, user (one file per model)
│   │   ├── migrations/
│   │   └── schema.prisma
│   ├── prisma.config.ts
│   └── src/
│       ├── controllers/     # auth, chats, users, healthCheck
│       ├── db/              # Prisma client + connectDB
│       ├── middlewares/     # verifyJWT, errorHandler
│       ├── routers/
│       ├── sockets/         # socket JWT auth (index.ts) + chat events (chat.socket.ts)
│       ├── utils/           # ApiError, ApiResponse, asyncHandler
│       ├── validators/      # Zod schemas
│       ├── app.ts           # Express app, middleware, routes
│       └── index.ts         # HTTP server + Socket.IO server
│
└── frontend/
    ├── public/_redirects    # SPA fallback for static hosting
    └── src/
        ├── api/             # axios calls: auth, chats, users
        ├── components/
        │   ├── chat/        # ChatTopBar, ChatSidebar, ChatWindow, MessageBubble, ...
        │   ├── header/ footer/ layout/
        │   └── routes/      # ProtectedRoutes, PublicRoutes
        ├── constant/        # page text
        ├── context/         # AuthContext
        ├── lib/             # axios instance, socket instance
        ├── pages/           # Home, About, Login, Register, Chat
        └── types/
```

## API

Base URL: `/api/v1`. Routes marked 🔒 need the `accessToken` cookie.

| Method | Route                        | Description |
| ------ | ---------------------------- | ----------- |
| GET    | `/healthcheck`               | Server health check |
| POST   | `/auth/register-user`        | Create an account |
| POST   | `/auth/login-user`           | Log in, sets `accessToken` and `refreshToken` cookies |
| POST   | `/auth/logout` 🔒            | Log out, deletes the refresh token and clears cookies |
| POST   | `/auth/refresh-token`        | Get new tokens using the refresh token cookie |
| GET    | `/auth/me` 🔒                | Get the logged-in user |
| GET    | `/users?query=<text>` 🔒     | Search users by name or username (max 10, excludes you) |
| GET    | `/chats` 🔒                  | My chats with participants and last message, newest first |
| POST   | `/chats` 🔒                  | Create or get a chat with `{ receiverId }` |
| GET    | `/chats/:chatId/messages` 🔒 | All messages of a chat, oldest first |

Successful responses look like this:

```json
{ "success": true, "statusCode": 200, "message": "chats fetched successfully", "data": [] }
```

Errors look like this:

```json
{ "success": false, "message": "Invalid Credentials", "errors": [], "data": null }
```

### Socket events

| Event              | Direction        | Payload |
| ------------------ | ---------------- | ------- |
| `send-message`     | client → server  | `{ receiverId, content }` |
| `receive-message`  | server → client  | The saved message: `{ id, content, chatId, senderId, createdAt, updatedAt }` |
| `message-error`    | server → client  | `{ message: "message not sent" }` |

## Run it locally

### Requirements

- Node.js (a recent LTS version)
- PostgreSQL database

### 1. Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=8080
DATABASE_URI=postgresql://USER:PASSWORD@localhost:5432/chat_app
ACCESS_TOKEN_SECRET=your-access-token-secret
REFRESH_TOKEN_SECRET=your-refresh-token-secret
CORS_ORIGIN=http://localhost:5173
```

Run the migrations (this also generates the Prisma client) and start the server:

```bash
npx prisma migrate dev
npm run dev
```

### 2. Frontend

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:8080/api/v1
VITE_SOCKET_URL=http://localhost:8080
```

```bash
npm run dev
```

Open http://localhost:5173, register two users in two different browsers (or one normal and one private window), and start chatting.

### Scripts

| Folder   | Command             | What it does |
| -------- | ------------------- | ------------ |
| backend  | `npm run dev`       | Start the server with hot reload (tsx watch) |
| backend  | `npm run build`     | `prisma generate` + compile TypeScript to `dist/` |
| backend  | `npm start`         | Run the compiled server |
| backend  | `npm run typecheck` | Type-check without building |
| frontend | `npm run dev`       | Start the Vite dev server |
| frontend | `npm run build`     | Type-check and build for production |
| frontend | `npm run lint`      | Run ESLint |

## Known limitations

This is a learning project, not a production app.

- Messages are stored in plain text in the database. They are not end-to-end encrypted.
- The access token lasts 1 day. The backend has a refresh-token endpoint, but the frontend does not call it yet, so the user has to log in again after it expires.
- Cookies are set with `secure: false` for local development.
- A chat loads all of its messages at once (no pagination yet).
- There is no rate limiting yet.

## Coming in v2

- Horizontal scaling with Redis pub/sub (Socket.IO Redis adapter) so many servers can share messages
- End-to-end encryption for messages
- Group chats
- Typing indicator and online/offline status
- Unread message count and read receipts
- Cursor-based pagination for old messages
- Image and file sharing
- Rate limiting on APIs and socket events
- Auto refresh of the access token on the frontend
