import "dotenv/config";
import app from "./app.js";
import { Server } from "socket.io";
import { createServer } from "node:http";
import { connectDB, prisma } from "./db/index.js";
import * as cookie from "cookie";
import jwt from "jsonwebtoken";
import { omit } from "zod/mini";
// import { parse } from "cookie";

const PORT = process.env.PORT || 5000;

// http server using express
const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: { origin: process.env.CORS_ORIGIN, credentials: true },
});

io.use(async (socket, next) => {
  const cookies = socket.handshake.headers.cookie;
  const parsedCookies = cookie.parseCookie(cookies || "");
  const fetchedToken = parsedCookies.accessToken;
  const accessTokenKey = process.env.ACCESS_TOKEN_SECRET;

  if (!fetchedToken) {
    return next(new Error(`Invalid Token`));
  }

  if (!accessTokenKey) {
    return next(new Error(`Internal Server Error`));
  }

  const decodedToken = jwt.verify(fetchedToken, accessTokenKey) as {
    userId: string;
  };

  try {
    const user = await prisma.user.findUnique({
      where: { id: decodedToken.userId },
      omit: { password: true },
    });

    if (!user) {
      return next(new Error(`User not found`));
    }

    socket.data.user = user;
    return next();
  } catch (error) {
    return next(new Error(`Invalid Token`));
  }
});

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

const startServer = async () => {
  try {
    await connectDB();
    httpServer.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    if (error instanceof Error) {
      console.log(error.message);
    } else {
      console.log(error);
    }
    process.exit(1);
  }
};

startServer();
