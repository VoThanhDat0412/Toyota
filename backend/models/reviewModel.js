import mongoose from "mongoose";

const replySchema = new mongoose.Schema({
  userName: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  replies: [
    {
      userName: String,
      message: String,
      createdAt: { type: Date, default: Date.now },
    },
  ],
});

const reviewSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    userName: String,
    serviceName: String,
    rating: Number,
    comment: String,
    replies: [replySchema],
  },
  { timestamps: true }
);

export default mongoose.model("Review", reviewSchema);
