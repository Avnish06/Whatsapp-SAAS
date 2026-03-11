import express from "express";
import { getAnalytics } from "../controllers/analyticsController.js";
import { oauth } from "../Middleware/OAuth.js";

const analyticsRouter = express.Router();
analyticsRouter.get("/", oauth, getAnalytics);

export { analyticsRouter };
