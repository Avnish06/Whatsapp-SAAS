import express from "express";
import { Signup, login, logout, googleAuth, updateProfile, getProfile } from "../controllers/auth.controller.js";
import { oauth } from "../Middleware/OAuth.js";

const authRouter = express.Router();

authRouter.post("/signup", Signup);
authRouter.post("/login", login);
authRouter.post("/google", googleAuth);
authRouter.get("/profile", oauth, getProfile);
authRouter.put("/profile", oauth, updateProfile);
authRouter.get("/logout", logout);

export { authRouter };
