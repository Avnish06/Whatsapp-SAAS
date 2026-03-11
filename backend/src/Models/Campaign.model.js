import mongoose from "mongoose";

const campaignSchema = new mongoose.Schema(
    {
        campaignName: {
            type: String,
            required: true
        },
        campaignType: {
            type: String,
            default: "Marketing"
        },
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        templateId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Temp",
            required: false
        },
        subject: {
            type: String,
            default: ""
        },
        blocks: {
            type: Array,
            default: []
        },
        contacts: {
            type: [String],
            default: []
        },
        variables: {
            type: Object,
            default: {}
        },
        renderedHtml: {
            type: String
        },
        inbuiltTemplate: {
            type: Boolean,
            default: false
        },
        status: {
            type: String,
            enum: ["draft", "scheduled", "sent"],
            default: "draft"
        },
        totalSent: {
            type: Number,
            default: 0
        },
        totalOpened: {
            type: Number,
            default: 0
        },
        totalDelivered: {
            type: Number,
            default: 0
        },
        totalBounced: {
            type: Number,
            default: 0
        },
        recipients: [{
            phonenumber: String,
            sentAt: Date,
            messageId: String,
            status: { type: String, default: "sent" },
            opened: { type: Boolean, default: false },
            bounced: { type: Boolean, default: false },
            error: String
        }]
    },
    { timestamps: true }
);

export const Campaign = mongoose.model("Campaign", campaignSchema);
