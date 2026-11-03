import type { Server } from "socket.io";
import { prisma } from "../db/index.js";

export const registeredChatHandlers = (io: Server) => {
  io.on("connection", (socket) => {
    // console.log(`User Connected: ${socket.id}`, socket.data.user.userName);
    socket.join(socket.data.user.id);
    socket.on("send-message", async (data) => {
      // console.log(data);
      const sender = socket.data.user;

      // for one on one chat
      try {
        let existingChat = await prisma.chat.findFirst({
          where: {
            AND: [
              { participants: { some: { id: sender.id } } },
              { participants: { some: { id: data.receiverId } } },
            ],
          },
        });

        if (!existingChat) {
          existingChat = await prisma.chat.create({
            data: {
              participants: {
                connect: [{ id: sender.id }, { id: data.receiverId }],
              },
            },
          });
        }

        const message = await prisma.message.create({
          data: {
            content: data.content,
            senderId: sender.id,
            chatId: existingChat.id,
          },
        });

        await prisma.chat.update({
          where: { id: existingChat.id },
          data: {
            updatedAt: new Date(),
          },
        });

        io.to(data.receiverId).emit("receive-message", message);
        io.to(sender.id).emit("receive-message", message);
      } catch (error) {
        console.error(`send message  error : ${error}`);
        socket.emit("message-error", { message: "message not sent" });
      }
    });
  });
};
