import * as cookie from "cookie";
import jwt from "jsonwebtoken";
import { prisma } from "../db/index.js";
import { Server } from "socket.io";
import { registeredChatHandlers } from "./chat.socket.js";

export const initializeSocket = (io: Server) => {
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

    try {
      const decodedToken = jwt.verify(fetchedToken, accessTokenKey) as {
        userId: string;
      };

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

  registeredChatHandlers(io);
};

// export const
