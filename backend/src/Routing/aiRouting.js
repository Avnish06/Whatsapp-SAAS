import express from "express";
import { generateAITemplate } from "../controllers/ai.controller.js";
import { oauth } from "../Middleware/OAuth.js";

const aiRouter = express.Router();
aiRouter.post("/generate", oauth, generateAITemplate);

export { aiRouter };
