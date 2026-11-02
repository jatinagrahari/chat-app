import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { errorHandler } from "./middlewares/error.middleware.js";

const app = express();
app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  }),
);

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(cookieParser());
app.use(express.static("public"));

// import the routes
import healthRouter from "./routers/healthCheck.routes.js";
import authRouter from "./routers/auth.routes.js";
import userRouter from "./routers/users.routes.js";
import chatRouter from "./routers/chats.routes.js";

// declaring routes
app.use("/api/v1/healthcheck", healthRouter);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/users", userRouter);
app.use("/api/v1/chats", chatRouter);
app.use(errorHandler);

export default app;
