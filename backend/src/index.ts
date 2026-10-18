import app from "./app.js";
import { Server } from "socket.io";
import { registeredChatHandlers } from "./sockets/chat.socket.js";
import { createServer } from "node:http";

const PORT = process.env.PORT || 5000;

// http server using express

const httpServer = createServer(app);

// attach socket io to the http server

const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

// register socket event handlers
registeredChatHandlers(io);

// Start the server
httpServer.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// app.listen(PORT, () => {
//   console.log(`server is running in the ${PORT} `);
// });
