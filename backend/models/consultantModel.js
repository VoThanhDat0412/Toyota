import mongoose from "mongoose";

const consultantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  position: { type: String, required: true },
  category: { type: String, required: true }, 
  email: { type: String },
  phone: { type: String },
  image: { type: String },
  createdAt: { type: Date, default: Date.now },
});

const consultantModel =
  mongoose.models.consultant || mongoose.model("consultant", consultantSchema);

export default consultantModel;
