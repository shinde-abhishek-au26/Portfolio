import mongoose, { Schema, type InferSchemaType } from "mongoose";

const MessageSchema = new Schema(
    {
        sender: { type: String, enum: ['user', 'bot'], required: true },
        text: { type: String, required: true },
        timeStampe: { type: Date, default: Date.now(), }
    },
    {
        _id: false
    }
)

const InquirySchema = new Schema(
    {
        sessionId: { type: String, required: true, unique: true, index: true },
        name: { type: String, trim: true, default: '' },
        email: { type: String, trim: true, lowercase: true, default: '' },
        company: { type: String, trim: true, default: '' },
        summary: { type: String, trim: true, default: '' },
        messages: { type: [MessageSchema], default: [] },
    },
    { timestamps: true }
);


export type InquiryDocument = InferSchemaType<typeof InquirySchema>;

export const Inquiry =
    mongoose.models.Inquiry || mongoose.model('Inquiry', InquirySchema);