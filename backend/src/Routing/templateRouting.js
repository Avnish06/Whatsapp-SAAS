import express from "express";
import { getAllTemplates, getTemplateById, createTemplate } from "../controllers/template.controller.js";
import { oauth } from "../Middleware/OAuth.js";

const templateRouter = express.Router();
templateRouter.get("/", getAllTemplates);
templateRouter.get("/:id", getTemplateById);
templateRouter.post("/", oauth, createTemplate);

export { templateRouter };
