import express from "express";
import {
  adminCreateCar,
  adminUpdateCar,
  adminDeleteCar,
  adminGetCars,
  adminGetCarById,
  adminGetCarsByCategory,
} from "../controllers/adminCarController.js";

import upload from "../middleware/multer.js";
import authAdmin from "../middleware/authAdmin.js";

const router = express.Router();

// GET all
router.get("/", authAdmin, adminGetCars);

// GET by id
router.get("/:id", authAdmin, adminGetCarById);

// POST create
router.post("/", authAdmin, upload.single("image"), adminCreateCar);

// PUT update
router.put("/:id", authAdmin, upload.single("image"), adminUpdateCar);

// DELETE
router.delete("/:id", authAdmin, adminDeleteCar);

// optional: filter by category (if needed)
router.get("/category/:category", authAdmin, adminGetCarsByCategory);

export default router;
