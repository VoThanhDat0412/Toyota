import mongoose from "mongoose";

const carSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    image: { type: String, required: true },

    category: {
      type: String,
      enum: ["TẤT CẢ", "SEDAN", "SUV", "ĐA DỤNG", "BÁN TẢI", "HATCHBACK"],
      required: true,
    },

    origin: { type: String, required: true },
    bodyStyle: { type: String, required: true },
    transmission: { type: String, required: true },
    fuel: { type: String, required: true },
    seats: { type: Number, required: true },

    price: { type: Number, required: true } 
  },
  { timestamps: true }
);

export default mongoose.model("Car", carSchema);
