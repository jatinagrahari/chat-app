import { registerUser } from "../controllers/auth.controller.js";
import { Router } from "express";

const authRouter = Router();

authRouter.route("/register-user").post(registerUser);

export default authRouter;
