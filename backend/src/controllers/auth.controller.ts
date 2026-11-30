import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { prisma } from "../db/index.js";
import bcrypt from "bcrypt";
import {
  registerUserSchema,
  loginUserSchema,
} from "../validators/user.validator.js";
import { Prisma } from "../generated/prisma/client.js";
import jwt from "jsonwebtoken";
import crypto from "crypto";

const generateToken = async (userId: string) => {
  try {
    const accessTokenSecret = process.env.ACCESS_TOKEN_SECRET;
    const refreshTokenSecret = process.env.REFRESH_TOKEN_SECRET;

    let accessToken: string = "";
    let refreshToken: string = "";

    if (!(accessTokenSecret && refreshTokenSecret)) {
      throw new ApiError(500, `Internal Server Error`);
    }

    accessToken = jwt.sign({ userId }, accessTokenSecret, {
      expiresIn: "1d",
    });

    refreshToken = jwt.sign({ userId }, refreshTokenSecret, {
      expiresIn: "7d",
    });

    const tokenHash = crypto
      .createHash("sha256")
      .update(refreshToken)
      .digest("hex");

    const expiryDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await prisma.refreshToken.create({
      data: {
        userId,
        tokenHash,
        expiresAt: expiryDate,
      },
    });

    return { refreshToken, accessToken };
  } catch (error) {
    throw new ApiError(500, `failed to generate tokens`);
  }
};

const registerUser = asyncHandler(async (req: Request, res: Response) => {
  const result = registerUserSchema.safeParse(req.body);
  if (!result.success) {
    throw new ApiError(400, result.error.issues[0]?.message || "Invalid Input");
  }

  const { userName, email, fullName, password } = result.data;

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

const loginUser = asyncHandler(async (req: Request, res: Response) => {
  const result = loginUserSchema.safeParse(req.body);
  if (!result.success) {
    throw new ApiError(400, result.error.issues[0]?.message || "Invalid Input");
  }

  const { identifier, password } = result.data;

  const existingUser = await prisma.user.findFirst({
    where: { OR: [{ userName: identifier }, { email: identifier }] },
  });

  if (!existingUser) {
    throw new ApiError(401, `Invalid Credentials`);
  }

  const isPasswordValid = await bcrypt.compare(password, existingUser.password);

  if (!isPasswordValid) {
    throw new ApiError(401, `Invalid Credentials`);
  }

  const tokens = await generateToken(existingUser.id);

  const { refreshToken, accessToken } = tokens;

  const options = {
    httpOnly: true,
    // secure: true, // use when the code in production
    secure: false,
  };
  const { password: _, ...safeUser } = existingUser;

  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(new ApiResponse(200, safeUser, `User Logged in Successfully`));
});

const logoutUser = asyncHandler(async (req: Request, res: Response) => {
  const refreshToken = req.cookies.refreshToken || req.body.refreshToken;
  const options = {
    httpOnly: true,
    // secure: true, // use when the code in production
    secure: false,
  };
  if (!refreshToken) {
    return res
      .status(200)
      .clearCookie("accessToken", options)
      .clearCookie("refreshToken", options)
      .json(new ApiResponse(200, {}, `Logged out successfully`));
  }
  const hashedToken = crypto
    .createHash("sha256")
    .update(refreshToken)
    .digest("hex");

  await prisma.refreshToken.deleteMany({ where: { tokenHash: hashedToken } });

  return res
    .status(200)
    .clearCookie("accessToken", options)
    .clearCookie("refreshToken", options)
    .json(new ApiResponse(200, {}, `Logged out successfully`));
});

const refreshAccessToken = asyncHandler(async (req: Request, res: Response) => {
  const incomingRefreshToken =
    req.cookies.refreshToken || req.body.refreshToken;

  const options = {
    httpOnly: true,
    // secure: true, // use when the code in production
    secure: false,
  };

  if (!incomingRefreshToken) {
    return res
      .status(401)
      .clearCookie("accessToken", options)
      .clearCookie("refreshToken", options)
      .json(new ApiResponse(401, {}, `refresh token missing Please Login`));
  }

  const refreshTokenKey = process.env.REFRESH_TOKEN_SECRET;

  if (!refreshTokenKey) {
    throw new ApiError(500, "Internal Server Error");
  }
  try {
    jwt.verify(incomingRefreshToken, refreshTokenKey) as {
      userId: string;
    };
  } catch (error) {
    throw new ApiError(401, `Invalid or Expired Token`);
  }

  const hashedToken = crypto
    .createHash("sha256")
    .update(incomingRefreshToken)
    .digest("hex");

  const storedToken = await prisma.refreshToken.findUnique({
    where: { tokenHash: hashedToken },
  });

  if (!storedToken) {
    throw new ApiError(401, `unauthorized access`);
  }

  const refreshedToken = await generateToken(storedToken.userId);

  await prisma.refreshToken.delete({
    where: { id: storedToken?.id },
  });

  const { refreshToken, accessToken } = refreshedToken;

  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(new ApiResponse(200, {}, `Access Token is refreshed`));
});

const getMe = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id;

  if (!userId) {
    throw new ApiError(401, `Unauthorized access`);
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    omit: {
      password: true,
    },
  });

  if (!user) {
    throw new ApiError(404, `User not found`);
  }

  return res
    .status(200)
    .json(new ApiResponse(200, user, `user fetched successfully`));
});

export { registerUser, loginUser, logoutUser, refreshAccessToken, getMe };
