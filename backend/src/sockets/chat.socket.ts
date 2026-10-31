import type { Server } from "socket.io";

export const registeredChatHandlers = (io: Server) => {
  io.on("connection", (socket) => {
    console.log(`User Connected: ${socket.id}`, socket.data.user.userName);
    socket.join(socket.data.user.id);
    socket.on("send-message", (data) => {
      console.log(data);
      const sender = socket.data.user;

      io.to(data.receiverId).emit("receive-message", {
        senderId: sender.id,
        senderName: sender.userName,
        content: data.content,
        sentAt: new Date(),
      });
    });
  });
};
