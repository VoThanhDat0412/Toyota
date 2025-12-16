import mongoose from "mongoose";
import "../models/userModel.js"; 

const bookingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user", 
      required: true,
    },
    serviceType: { type: String, required: true },
    licensePlate: { type: String, required: true },
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    province: { type: String, required: true },
    dealer: { type: String, required: true },
    date: { type: Date, required: true },
    status: { type: String, default: "Chờ xác nhận" },
    assignedStaffId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "staff",
  default: null,
},

  },
  
  { timestamps: true }
);

const bookingModel =
  mongoose.models.booking || mongoose.model("booking", bookingSchema);

export default bookingModel;
