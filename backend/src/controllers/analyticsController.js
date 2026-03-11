import { Campaign } from "../Models/Campaign.model.js";

export const getAnalytics = async (req, res) => {
    try {
        const campaigns = await Campaign.find({ userId: req.userId });
        const totalSent = campaigns.reduce((sum, c) => sum + c.totalSent, 0);
        const totalOpened = campaigns.reduce((sum, c) => sum + c.totalOpened, 0);
        const totalDelivered = campaigns.reduce((sum, c) => sum + c.totalDelivered, 0);

        return res.status(200).json({
            totalCampaigns: campaigns.length,
            totalSent,
            totalOpened,
            totalDelivered,
            campaigns: campaigns.map(c => ({
                id: c._id,
                name: c.campaignName,
                sent: c.totalSent,
                delivered: c.totalDelivered,
                opened: c.totalOpened,
                status: c.status
            }))
        });
    } catch (error) {
        return res.status(500).json({ message: "Error fetching analytics", error: error.message });
    }
};
