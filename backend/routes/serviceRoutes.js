import express from "express";
import multer from "multer";
import {
  addService,
  updateService,
  deleteService,
  getAllServices,
  listServices,
  uploadImage,
  searchService,
} from "../controllers/serviceController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// Admin
router.get("/list", listServices);
router.get("/search", searchService);
router.post("/add", upload.single("image"), addService);
router.put("/update/:id", upload.single("image"), updateService);
router.delete("/delete/:id", deleteService);

// Public
router.get("/all", getAllServices);

// Upload ảnh riêng
router.post("/upload", upload.single("image"), uploadImage);

export default router;
