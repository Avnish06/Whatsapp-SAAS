import express from "express";
import { saveUserDetails, getUserDetails } from "../controllers/userDetailsController.js";
import { oauth } from "../Middleware/OAuth.js";

const userDetailsRouter = express.Router();
userDetailsRouter.post("/", oauth, saveUserDetails);
userDetailsRouter.get("/", oauth, getUserDetails);

export { userDetailsRouter };
