import { Campaign } from "../Models/Campaign.model.js";
import { User } from "../Models/user.models.js";

export const createCampaign = async (req, res) => {
    try {
        const { campaignName, campaignType, templateId, subject, variables, blocks, contacts } = req.body;

        if (!campaignName) {
            return res.status(400).json({ message: "Campaign name is required" });
        }

        const campaign = await Campaign.create({
            campaignName,
            campaignType: campaignType || "Marketing",
            templateId,
            subject,
            variables,
            blocks,
            contacts,
            userId: req.userId,
            status: "draft"
        });

        return res.status(201).json({ message: "Campaign created successfully", campaign });
    } catch (error) {
        return res.status(500).json({ message: "Error creating campaign", error: error.message });
    }
};

import { sendTextMessage, getAccountInfo } from "../utils/whatsappService.js";

export const verifyWhatsAppConnection = async (req, res) => {
    try {
        const { whatsappAccessToken, whatsappPhoneNumberId } = req.body;
        
        if (!whatsappAccessToken || !whatsappPhoneNumberId) {
            return res.status(400).json({ success: false, message: "Access Token and Phone Number ID are required for verification" });
        }

        const data = await getAccountInfo({
            accessToken: whatsappAccessToken,
            phoneNumberId: whatsappPhoneNumberId
        });

        return res.status(200).json({ 
            success: true, 
            message: "Connection successful!", 
            details: {
                id: data.id,
                status: data.verified_name || "Verified"
            }
        });
    } catch (error) {
        return res.status(400).json({ success: false, message: error.message });
    }
};

export const sendCampaign = async (req, res) => {
    try {
        const { name, subject, contacts, blocks } = req.body;

        if (!name || !contacts || !blocks) {
            return res.status(400).json({ message: "Missing required campaign data" });
        }

        // 1. Convert blocks to a single text message for WhatsApp
        const messageBody = blocks
            .filter(block => block.type === "text")
            .map(block => block.data?.text || "")
            .join("\n\n");

        // Check for image blocks
        const imageBlock = blocks.find(block => block.type === "image");
        const imageUrl = imageBlock?.data?.url;

        if (!messageBody.trim() && !imageUrl) {
            return res.status(400).json({ message: "Campaign has no content to send" });
        }

        // 2. Send messages via WhatsApp Cloud API
        const results = [];
        const user = await User.findById(req.userId);
        
        const credentials = {
            accessToken: user.whatsappAccessToken || process.env.WHATSAPP_ACCESS_TOKEN,
            phoneNumberId: user.whatsappPhoneNumberId || process.env.WHATSAPP_PHONE_NUMBER_ID
        };

        for (const phone of contacts) {
            try {
                const normalizedPhone = phone.startsWith("+") ? phone.slice(1) : phone;
                let response;

                if (imageUrl) {
                    // Send as image with caption
                    response = await sendImageMessage(normalizedPhone, imageUrl, messageBody, credentials);
                } else {
                    // Send as text only
                    response = await sendTextMessage(normalizedPhone, messageBody, credentials);
                }

                results.push({
                    phonenumber: phone,
                    sentAt: new Date(),
                    messageId: response.messages?.[0]?.id,
                    status: "sent",
                    bounced: false
                });
            } catch (err) {
                console.error(`Failed to send to ${phone}:`, err.message);
                results.push({
                    phonenumber: phone,
                    sentAt: new Date(),
                    status: "failed",
                    bounced: true,
                    error: err.message
                });
            }
        }

        // 3. Save the results to the database
        const failedCount = results.filter(r => r.bounced).length;
        const successCount = results.length - failedCount;

        const campaign = await Campaign.create({
            campaignName: name,
            subject,
            contacts,
            blocks,
            userId: req.userId,
            status: "sent",
            totalSent: successCount,
            totalBounced: failedCount,
            recipients: results
        });

        return res.status(200).json({ 
            success: true, 
            message: `Campaign processed. ${successCount} sent, ${failedCount} failed.`, 
            campaign 
        });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error while sending campaign", error: error.message });
    }
};

export const getCampaigns = async (req, res) => {
    try {
        const campaigns = await Campaign.find({ userId: req.userId }).sort({ createdAt: -1 });
        return res.status(200).json(campaigns);
    } catch (error) {
        return res.status(500).json({ message: "Error fetching campaigns", error: error.message });
    }
};
