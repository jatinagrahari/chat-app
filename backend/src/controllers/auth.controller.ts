import type { Request, Response } from "express";
// import type { RegisterUserBody } from "../types/index.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { prisma } from "../db/index.js";
import bcrypt from "bcrypt";
import { registerUserSchema } from "../validators/user.validator.js";
import { Prisma } from "../generated/prisma/client.js";

const generateToken = () => {};

const registerUser = asyncHandler(async (req: Request, res: Response) => {
  const result = registerUserSchema.safeParse(req.body);
  if (!result.success) {
    throw new ApiError(400, result.error.issues[0]?.message || "Invalid Input");
  }

  const { userName, email, fullName, password } = result.data;

  if ([userName, fullName, email, password].some((field) => !field?.trim())) {
    throw new ApiError(400, "All fields are required");
  }

  const existingUser = await prisma.user.findFirst({
    where: { OR: [{ userName }, { email }] },
  });

  if (existingUser) {
    throw new ApiError(409, `User already registered`);
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    const user = await prisma.user.create({
      data: {
        userName,
        fullName,
        email,
        password: hashedPassword,
      },
      omit: { password: true },
    });
    return res
      .status(201)
      .json(new ApiResponse(201, user, `account created successfully`));
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new ApiError(409, "User already registered");
    }
    throw error;
  }
});

export { registerUser };
