import {
  loginUser,
  logoutUser,
  refreshAccessToken,
  registerUser,
} from "../controllers/auth.controller.js";
import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const authRouter = Router();

authRouter.route("/register-user").post(registerUser);
authRouter.route("/login-user").post(loginUser);
authRouter.route("/logout").post(verifyJWT, logoutUser);
authRouter.route("/refresh-token").post(refreshAccessToken);

export default authRouter;
