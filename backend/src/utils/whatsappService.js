import axios from "axios";

/**
 * WhatsApp Business Cloud API Service
 */
const WHATSAPP_API_VERSION = "v21.0"; // Using the latest stable version
const BASE_URL = `https://graph.facebook.com/${WHATSAPP_API_VERSION}`;

/**
 * Send a simple text message via WhatsApp Cloud API
 * @param {string} to - Recipient phone number (with country code, no +)
 * @param {string} text - Message body
 * @param {object} credentials - Optional { accessToken, phoneNumberId }
 */
export const sendTextMessage = async (to, text, credentials = {}) => {
    const accessToken = credentials.accessToken || process.env.WHATSAPP_ACCESS_TOKEN;
    const phoneNumberId = credentials.phoneNumberId || process.env.WHATSAPP_PHONE_NUMBER_ID;

    if (!accessToken || !phoneNumberId) {
        throw new Error("WhatsApp API credentials missing in .env");
    }

    try {
        const response = await axios.post(
            `${BASE_URL}/${phoneNumberId}/messages`,
            {
                messaging_product: "whatsapp",
                recipient_type: "individual",
                to: to,
                type: "text",
                text: { body: text },
            },
            {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "Content-Type": "application/json",
                },
            }
        );

        return response.data;
    } catch (error) {
        console.error("WhatsApp Send Error:", error.response?.data || error.message);
        throw new Error(error.response?.data?.error?.message || "Failed to send WhatsApp message");
    }
};

/**
 * Send a template message (required for business-initiated conversations)
 * @param {string} to - Recipient phone number
 * @param {string} templateName - Name of the approved template
 * @param {string} languageCode - e.g. 'en_US'
 * @param {Array} components - Values for variables in the template
 */
export const sendTemplateMessage = async (to, templateName, languageCode = "en_US", components = []) => {
    const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
    const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;

    try {
        const response = await axios.post(
            `${BASE_URL}/${phoneNumberId}/messages`,
            {
                messaging_product: "whatsapp",
                to: to,
                type: "template",
                template: {
                    name: templateName,
                    language: { code: languageCode },
                    components: components
                },
            },
            {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "Content-Type": "application/json",
                },
            }
        );

        return response.data;
    } catch (error) {
        console.error("WhatsApp Template Send Error:", error.response?.data || error.message);
        throw new Error(error.response?.data?.error?.message || "Failed to send WhatsApp template");
    }
};

/**
 * Send an image message via WhatsApp Cloud API
 */
export const sendImageMessage = async (to, imageUrl, caption, credentials = {}) => {
    const accessToken = credentials.accessToken || process.env.WHATSAPP_ACCESS_TOKEN;
    const phoneNumberId = credentials.phoneNumberId || process.env.WHATSAPP_PHONE_NUMBER_ID;

    if (!accessToken || !phoneNumberId) {
        throw new Error("WhatsApp API credentials not configured");
    }

    try {
        const response = await axios.post(
            `${BASE_URL}/${phoneNumberId}/messages`,
            {
                messaging_product: "whatsapp",
                recipient_type: "individual",
                to: to,
                type: "image",
                image: {
                    link: imageUrl,
                    caption: caption || ""
                },
            },
            {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "Content-Type": "application/json",
                },
            }
        );

        return response.data;
    } catch (error) {
        console.error("WhatsApp Image Send Error:", error.response?.data || error.message);
        throw new Error(error.response?.data?.error?.message || "Failed to send WhatsApp image");
    }
};

/**
 * Verify if the WhatsApp Cloud API credentials are valid
 * @param {object} credentials - { accessToken, phoneNumberId }
 */
export const getAccountInfo = async (credentials) => {
    const { accessToken, phoneNumberId } = credentials;

    if (!accessToken || !phoneNumberId) {
        throw new Error("Missing Access Token or Phone Number ID");
    }

    try {
        const response = await axios.get(
            `${BASE_URL}/${phoneNumberId}`,
            {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
            }
        );

        return response.data;
    } catch (error) {
        console.error("WhatsApp Verification Error:", error.response?.data || error.message);
        throw new Error(error.response?.data?.error?.message || "Invalid WhatsApp credentials");
    }
};
