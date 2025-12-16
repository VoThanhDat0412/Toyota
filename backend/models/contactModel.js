import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String },
  phone: { type: String, required: true },
  message: { type: String },
  consultant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "consultant",
    default: null,
  },
  createdAt: { type: Date, default: Date.now },
});

const contactModel =
  mongoose.models.contact || mongoose.model("contact", contactSchema);

export default contactModel;
