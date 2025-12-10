import mongoose from "mongoose";
import slugify from "slugify";

const serviceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: String,
    price: { type: Number, required: true },
    duration: { type: Number, default: 30 },
    image: String,
    tags: [String],
    active: { type: Boolean, default: true },
    slug: { type: String, unique: true },
  },
  { timestamps: true }
);

serviceSchema.pre("save", function (next) {
  if (!this.slug && this.name) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
  next();
});

export default mongoose.model("Service", serviceSchema);
