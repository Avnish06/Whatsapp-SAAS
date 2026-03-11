import express from "express";
import { verifyWebhook, handleWebhook } from "../controllers/webhookController.js";

const webhookRouter = express.Router();

webhookRouter.get("/", verifyWebhook);
webhookRouter.post("/", handleWebhook);

export { webhookRouter };
