import { Router } from "express";
import { getHealthStatus } from "../controllers/healthCheck.controller.js";

const healthRouter = Router();

healthRouter.route("/").get(getHealthStatus);

export default healthRouter;
