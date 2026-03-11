import dotenv from "dotenv";
import express from "express";
import cookieParser from "cookie-parser"
import { db } from "./src/config/db.js";
import cors from "cors"
import { authRouter } from "./src/Routing/authRouting.js";
import { aiRouter } from "./src/Routing/aiRouting.js";
import { analyticsRouter } from "./src/Routing/analyticsRouting.js";
import { campaignRouter } from "./src/Routing/campaignRouting.js";
import { contactRouter } from "./src/Routing/contactRouting.js";
import { templateRouter } from "./src/Routing/templateRouting.js";
import { userDetailsRouter } from "./src/Routing/userDetailsRouting.js";
import { plansRouter } from "./src/Routing/plansRouting.js";
import { orderRouter } from "./src/Routing/orderRouting.js";
import { webhookRouter } from "./src/Routing/webhookRouting.js";

dotenv.config();

const PORT = process.env.PORT || 3000
const app = express()

app.use(express.json())
app.use(express.static('public'))
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(cors({
    origin: true,
    credentials: true
}))

db()
    .then(() => {
        app.listen(PORT, () => {
            console.log("Server is Listening on the port", PORT)
        })
    })
    .catch((error) => {
        console.log("Sommething went wrong, while verifying you", error)
    })

app.get("/", (req, res) => {
    res.send("Welcome to the Whatsapp SAAS")
})

app.use('/api/v1/auth', authRouter)
app.use('/api/v1/ai', aiRouter)
app.use('/api/v1/analytics', analyticsRouter)
app.use('/api/v1/campaign', campaignRouter)
app.use('/api/v1/contacts', contactRouter)
app.use('/api/v1/template', templateRouter)
app.use('/api/v1/user-details', userDetailsRouter)
app.use('/api/v1/plans', plansRouter)
app.use('/api/v1/orders', orderRouter)
app.use('/api/v1/webhook', webhookRouter)
