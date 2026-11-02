import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { prisma } from "../db/index.js";
import jwt from "jsonwebtoken";

const searchUsers = asyncHandler(async (req: Request, res: Response) => {
  const query = req.query.query;

  if (typeof query !== "string" || query.trim() === "") {
    throw new ApiError(400, `search quey is required`);
  }

  const searchText = query.trim();
  //   const mode = "insenstive"

  const users = await prisma.user.findMany({
    where: {
      OR: [
        { userName: { contains: searchText, mode: "insensitive" } },
        { fullName: { contains: searchText, mode: "insensitive" } },
      ],
      id: { not: req.user?.id },
    },
    select: {
      id: true,
      userName: true,
      fullName: true,
      avatar: true,
    },
    take: 10,
  });

  if (users.length === 0) {
    return res.status(200).json(new ApiResponse(200, {}, `No Users found`));
  }

  return res
    .status(200)
    .json(new ApiResponse(200, users, `Users fetched successfully`));
});

export { searchUsers };
