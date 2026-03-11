import { User } from "../Models/user.models.js";

export const contactDetails = async (req, res) => {
    try {
        const { contact } = req.body;
        if (!contact || !Array.isArray(contact) || contact.length === 0) {
            return res.status(400).json({ message: "Contacts are required" });
        }

        const user = await User.findById(req.userId);
        if (!user) return res.status(404).json({ message: "User not found" });

        user.contacts.push(...contact);
        user.contacts = [...new Set(user.contacts)];
        await user.save();

        return res.status(200).json({ message: "Contacts saved successfully" });
    } catch (error) {
        return res.status(500).json({ message: "Error saving contacts", error: error.message });
    }
};

export const getContacts = async (req, res) => {
    try {
        const user = await User.findById(req.userId);
        if (!user) return res.status(404).json({ message: "User not found" });
        return res.status(200).json(user.contacts);
    } catch (error) {
        return res.status(500).json({ message: "Error fetching contacts" });
    }
};
