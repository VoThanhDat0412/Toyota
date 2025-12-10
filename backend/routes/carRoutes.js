import express from "express";
import {
  getAllCars,
  getCarById,
  getCarsByCategory,
  getCarsByOrigin
} from "../controllers/carController.js";

const router = express.Router();

// Lấy toàn bộ xe
router.get("/", getAllCars);

// Lọc theo category
router.get("/category/:category", getCarsByCategory);

// Lọc theo origin
router.get("/origin/:origin", getCarsByOrigin);

// Lấy chi tiết theo ID (để cuối cùng tránh nhầm route)
router.get("/:id", getCarById);

export default router;
