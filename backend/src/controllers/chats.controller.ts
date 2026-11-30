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

const getChatMessages = asyncHandler(async (req: Request, res: Response) => {
  const { chatId } = req.params;

  if (typeof chatId !== "string" || chatId.trim() === "") {
    throw new ApiError(400, `Chat id is required`);
  }

  const userId = req.user?.id;

  if (!userId) {
    throw new ApiError(401, `Unauthorized access`);
  }

  const chat = await prisma.chat.findFirst({
    where: { id: chatId, participants: { some: { id: userId } } },
  });

  if (!chat) {
    throw new ApiError(404, `chat not found`);
  }

  const messages = await prisma.message.findMany({
    where: { chatId: chatId },
    orderBy: { createdAt: "asc" },
    include: {
      sender: {
        select: {
          id: true,
          userName: true,
          fullName: true,
          avatar: true,
        },
      },
    },
  });

  if (messages.length === 0) {
    return res
      .status(200)
      .json(new ApiResponse(200, messages, `No messages found`));
  }

  return res
    .status(200)
    .json(new ApiResponse(200, messages, `messages fetched successfully`));
});

const createOrGetChat = asyncHandler(async (req: Request, res: Response) => {
  const { receiverId } = req.body;

  if (!receiverId) {
    throw new ApiError(400, `Invalid recieverId`);
  }

  if (receiverId === req.user?.id) {
    throw new ApiError(400, `You cannot chat with yourself`);
  }

  const existingUser = await prisma.user.findUnique({
    where: { id: receiverId },
  });

  if (!existingUser) {
    throw new ApiError(404, `user not found`);
  }

  const chatInclude = {
    participants: {
      select: { id: true, userName: true, fullName: true, avatar: true },
    },
    messages: {
      orderBy: { createdAt: "desc" as const },
      take: 1,
    },
  };

  const chat = await prisma.chat.findFirst({
    where: {
      AND: [
        {
          participants: { some: { id: req.user?.id } },
        },
        { participants: { some: { id: receiverId } } },
      ],
    },
    include: chatInclude,
  });

  if (chat) {
    return res
      .status(200)
      .json(new ApiResponse(200, chat, `chat fetched success`));
  }

  const newChat = await prisma.chat.create({
    data: {
      participants: {
        connect: [{ id: req.user?.id }, { id: receiverId }],
      },
    },
    include: chatInclude,
  });

  return res
    .status(201)
    .json(new ApiResponse(201, newChat, `chat created success`));
});

export { getMyChats, getChatMessages, createOrGetChat };
