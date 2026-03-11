import { Temp } from "../Models/Template.model.js";

export const getAllTemplates = async (req, res) => {
    try {
        const templates = await Temp.find().sort({ createdAt: -1 });
        return res.status(200).json({ count: templates.length, templates });
    } catch (error) {
        return res.status(500).json({ message: "Error fetching templates" });
    }
};

export const getTemplateById = async (req, res) => {
    try {
        const { id } = req.params;
        const template = await Temp.findById(id);
        if (!template) return res.status(404).json({ message: "Template not found" });
        return res.status(200).json(template);
    } catch (error) {
        return res.status(500).json({ message: "Error fetching template" });
    }
};

export const createTemplate = async (req, res) => {
    try {
        const { name, category, componentName, fields } = req.body;
        const template = await Temp.create({ name, category, componentName, fields });
        return res.status(201).json({ message: "Template created successfully", template });
    } catch (error) {
        return res.status(500).json({ message: "Error creating template", error: error.message });
    }
};
