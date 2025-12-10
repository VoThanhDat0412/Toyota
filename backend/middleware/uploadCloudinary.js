import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import { v2 as cloudinary } from "cloudinary";
import connectCloudinary from "../config/cloudinary.js";

connectCloudinary();

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "toyota_services",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
  },
});

const upload = multer({ storage });
export default upload;
 