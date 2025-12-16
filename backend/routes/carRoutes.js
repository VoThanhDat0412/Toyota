import express from "express";
import {
  getAllCars,
  getCarById,
  getCarsByCategory,
  getCarsByOrigin
} from "../controllers/carController.js";

const router = express.Router();

router.get("/", getAllCars);
router.get("/category/:category", getCarsByCategory);
router.get("/origin/:origin", getCarsByOrigin);
router.get("/:id", getCarById);

export default router;
