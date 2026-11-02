import { getMyChats } from "../controllers/chats.controller.js";
import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const chatRouter = Router();

chatRouter.route("/").get(verifyJWT, getMyChats);

export default chatRouter;
