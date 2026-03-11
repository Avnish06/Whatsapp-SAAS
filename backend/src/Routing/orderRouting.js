import express from "express";
import { createOrder, verifyPayment, getMyOrders } from "../controllers/orderController.js";
import { oauth } from "../Middleware/OAuth.js";

export const orderRouter = express.Router();

// All order routes require authentication
orderRouter.post("/create", oauth, createOrder);
orderRouter.post("/verify", oauth, verifyPayment);
orderRouter.get("/my", oauth, getMyOrders);
