import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { prisma } from "../db/index.js";

const getMyChats = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id;

  if (!userId) {
    throw new ApiError(401, `Unauthorized access`);
  }

  const chats = await prisma.chat.findMany({
    where: { participants: { some: { id: userId } } },
    include: {
      participants: {
        select: {
          id: true,
          fullName: true,
          userName: true,
          avatar: true,
        },
      },
      messages: {
        orderBy: { createdAt: "desc" },
        take: 1,
      },
    },
    orderBy: { updatedAt: "desc" },
  });

  if (chats.length === 0) {
    return res.status(200).json(new ApiResponse(200, chats, `No Chats Found`));
  }

  return res
    .status(200)
    .json(new ApiResponse(200, chats, `chats fetched successfully`));
});

export { getMyChats };
