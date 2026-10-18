import type { Server } from "socket.io";

export const registeredChatHandlers = (io: Server) => {
  io.on("connection", (socket) => {
    console.log(`user is connected: ${socket.id}`);

    socket.on("disconnect", () => {
      console.log(`user disconnected: ${socket.id}`);
    });
  });
};
