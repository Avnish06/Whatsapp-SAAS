import { Campaign } from "../Models/Campaign.model.js";

/**
 * Handle WhatsApp Webhook verification
 */
export const verifyWebhook = async (req, res) => {
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];

    // Use a default token or fetch from env
    const VERIFY_TOKEN = process.env.WHATSAPP_WEBHOOK_TOKEN || "whatsapp_saas_token";

    if (mode && token) {
        if (mode === "subscribe" && token === VERIFY_TOKEN) {
            console.log("WEBHOOK_VERIFIED");
            return res.status(200).send(challenge);
        } else {
            return res.sendStatus(403);
        }
    }
};

/**
 * Handle incoming Webhook events (status updates)
 */
export const handleWebhook = async (req, res) => {
    const body = req.body;

    if (body.object) {
        if (
            body.entry &&
            body.entry[0].changes &&
            body.entry[0].changes[0].value.statuses &&
            body.entry[0].changes[0].value.statuses[0]
        ) {
            const statusObj = body.entry[0].changes[0].value.statuses[0];
            const messageId = statusObj.id;
            const status = statusObj.status; // delivered, read, failed

            console.log(`WhatsApp Status Update: ${messageId} -> ${status}`);

            try {
                // Find campaign containing this messageId
                const campaign = await Campaign.findOne({ "recipients.messageId": messageId });
                
                if (campaign) {
                    let updated = false;
                    campaign.recipients = campaign.recipients.map(recipient => {
                        if (recipient.messageId === messageId) {
                            if (status === "read") {
                                if (!recipient.opened) {
                                    recipient.opened = true;
                                    campaign.totalOpened += 1;
                                    updated = true;
                                }
                            }
                            if (status === "delivered") {
                                if (recipient.status !== "delivered" && recipient.status !== "read") {
                                    campaign.totalDelivered += 1;
                                    updated = true;
                                }
                            }
                            recipient.status = status;
                        }
                        return recipient;
                    });

                    if (updated || status === "delivered") {
                        await campaign.save();
                    }
                }
            } catch (err) {
                console.error("Error updating campaign status from webhook:", err.message);
            }
        }
        return res.status(200).send("EVENT_RECEIVED");
    } else {
        return res.sendStatus(404);
    }
};
