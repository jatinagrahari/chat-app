import { searchUsers } from "../controllers/users.controller.js";
import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const userRouter = Router();

userRouter.route("/").get(verifyJWT, searchUsers);

export default userRouter;
