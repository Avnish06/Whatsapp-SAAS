import express from "express";
import {
    getAllPlans,
    getAllPlansAdmin,
    createPlan,
    updatePlan,
    deletePlan,
    seedDefaultPlans
} from "../controllers/plansController.js";
import { oauth } from "../Middleware/OAuth.js";

export const plansRouter = express.Router();

// Public route – used by frontend pricing page
plansRouter.get("/all", getAllPlans);

// Admin-only routes (protected)
plansRouter.get("/admin/all", oauth, getAllPlansAdmin);
plansRouter.post("/admin/seed", oauth, seedDefaultPlans);
plansRouter.post("/admin/create", oauth, createPlan);
plansRouter.put("/admin/update/:id", oauth, updatePlan);
plansRouter.delete("/admin/delete/:id", oauth, deletePlan);
