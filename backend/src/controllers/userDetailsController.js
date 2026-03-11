import { Userdetail } from "../Models/Userdetail.models.js";
import { User } from "../Models/user.models.js";

export const saveUserDetails = async (req, res) => {
    try {
        const { 
            fullName, role, companyName, address, country, state, city, postcode, 
            contactsize, industrytype, website, businessDescription, 
            timezone, language, display_name,
            whatsappAccessToken, whatsappPhoneNumberId, whatsappBusinessAccountId 
        } = req.body;

        if (!fullName || !role || !companyName) {
            return res.status(400).json({ message: "Essential business data is missing" });
        }

        const details = await Userdetail.create({
            fullName,
            role,
            companyName,
            address: address || "Not provided",
            country: country || "India",
            state: state || "Not provided",
            city: city || "Not provided",
            postcode: postcode || "Not provided",
            contactsize: Number(contactsize) || 0,
            industrytype: industrytype || "Other",
            website,
            businessDescription,
            timezone: timezone || "UTC",
            language: language || "English",
            display_name
        });

        // Link to user if req.userId is available (from middleware)
        if (req.userId) {
            const updateFields = { userDetails: details._id };
            
            // If API keys are provided in the wizard, update them in the User model
            if (whatsappAccessToken) updateFields.whatsappAccessToken = whatsappAccessToken;
            if (whatsappPhoneNumberId) updateFields.whatsappPhoneNumberId = whatsappPhoneNumberId;
            if (whatsappBusinessAccountId) updateFields.whatsappBusinessAccountId = whatsappBusinessAccountId;

            await User.findByIdAndUpdate(req.userId, updateFields);
        }

        return res.status(200).json({ message: "Configuration saved successfully", details });
    } catch (error) {
        return res.status(500).json({ message: "Error saving user details", error: error.message });
    }
};

export const getUserDetails = async (req, res) => {
    try {
        const user = await User.findById(req.userId).populate("userDetails");
        if (!user || !user.userDetails) {
            return res.status(404).json({ message: "User details not found" });
        }
        return res.status(200).json(user.userDetails);
    } catch (error) {
        return res.status(500).json({ message: "Error fetching user details", error: error.message });
    }
};
