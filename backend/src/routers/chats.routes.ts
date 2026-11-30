import {
  createOrGetChat,
  getChatMessages,
  getMyChats,
} from "../controllers/chats.controller.js";
import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const chatRouter = Router();

chatRouter.route("/").get(verifyJWT, getMyChats);
chatRouter.route("/:chatId/messages").get(verifyJWT, getChatMessages);
chatRouter.route("/").post(verifyJWT, createOrGetChat);

export default chatRouter;
