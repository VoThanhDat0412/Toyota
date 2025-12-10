import express from "express";
import {
  createBooking,
  getAllBookings,
  getBookings,
  deleteBooking,
  updateBooking,
  updateBookingStatus,
} from "../controllers/bookingController.js";

import authUser from "../middleware/authUser.js";
import authAdmin from "../middleware/authAdmin.js";

const router = express.Router();

router.post("/", authUser, createBooking);   
router.post("/create", authUser, createBooking);
router.get("/my", authUser, getBookings);
router.get("/all", authAdmin, getAllBookings);

router.put("/:id", authAdmin, updateBooking);

router.put("/status/:id", authAdmin, updateBookingStatus);
router.delete("/:id", authAdmin, deleteBooking);

export default router;
