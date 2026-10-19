# Real-Time Chat App

A real-time chat application built with React, TypeScript, Node.js, Express, and Socket.IO. The project focuses on real-time communication, WebSockets, and client-server architecture.

## Overview

This project demonstrates how real-time messaging works using Socket.IO, allowing connected clients to send and receive messages instantly.

The initial implementation focuses on establishing connections, handling socket events, and broadcasting messages between clients.

## Tech Stack

### Frontend

- React
- TypeScript
- Vite
- Socket.IO Client

### Backend

- Node.js
- Express.js
- TypeScript
- Socket.IO

### Planned Technologies

- PostgreSQL
- Prisma ORM

## Features

### Implemented

- Real-time communication using Socket.IO
- Client-server communication
- Message broadcasting
- Socket connection and disconnection handling
- Separate frontend and backend architecture

### Planned

- User authentication and authorization
- Persistent message storage
- One-to-one messaging
- Group chats
- Conversation history
- Online/offline status
- Typing indicators
- Message delivery and read receipts

## Project Structure

```text
chat-app/
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.ts
│
├── backend/
│   ├── src/
│   │   ├── app.ts
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
│
└── README.md
```
