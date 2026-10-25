import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";
import { prisma } from "../db/index.js";

export const verifyJWT = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const token =
        req.cookies?.accessToken ||
        req.header("Authorization")?.replace("Bearer ", "");

      if (!token) {
        throw new ApiError(401, `Unauthorized access`);
      }

      const acessTokenSecret = process.env.ACCESS_TOKEN_SECRET;

      if (!acessTokenSecret) {
        throw new ApiError(500, `Internal Server Error`);
      }
      const decodedTokenInfo = jwt.verify(token, acessTokenSecret) as {
        userId: string;
      };

      const user = await prisma.user.findUnique({
        where: { id: decodedTokenInfo?.userId },
        omit: { password: true },
      });

      if (!user) {
        throw new ApiError(401, `Unauthorized Access`);
      }

      req.user = user;
      next();
    } catch (error) {
      if (error instanceof Error) {
        throw new ApiError(401, error?.message || "Invalid access token");
      }
      throw new ApiError(401, "Invalid access token");
    }
  },
);
