import express from "express";
import { createCampaign, sendCampaign, getCampaigns, verifyWhatsAppConnection } from "../controllers/campaignControllers.js";
import { oauth } from "../Middleware/OAuth.js";

const campaignRouter = express.Router();

campaignRouter.post("/", oauth, createCampaign); // Restore
campaignRouter.get("/", oauth, getCampaigns); // Restore
campaignRouter.post("/create", oauth, createCampaign);
campaignRouter.get("/all", oauth, getCampaigns);
campaignRouter.post("/send", oauth, sendCampaign);
campaignRouter.post("/verify-connection", oauth, verifyWhatsAppConnection);

export { campaignRouter };
