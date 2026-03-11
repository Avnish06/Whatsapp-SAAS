import express from "express";
import { contactDetails, getContacts } from "../controllers/contact.js";
import { oauth } from "../Middleware/OAuth.js";

const contactRouter = express.Router();
contactRouter.post("/", oauth, contactDetails);
contactRouter.get("/", oauth, getContacts);

export { contactRouter };
