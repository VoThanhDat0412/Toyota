import express from 'express';
import { loginAdmin, appointmentsAdmin, appointmentCancel, adminDashboard,getAllBookings,
    deleteBooking, updateBookingStatus
 } from '../controllers/adminController.js';
import authAdmin from '../middleware/authAdmin.js';
import upload from '../middleware/multer.js'; 
const adminRouter = express.Router();

adminRouter.post("/login", loginAdmin)
adminRouter.get("/appointments", authAdmin, appointmentsAdmin)
adminRouter.post("/cancel-appointment", authAdmin, appointmentCancel)
adminRouter.get("/dashboard", authAdmin, adminDashboard)
adminRouter.get("/bookings", authAdmin, getAllBookings)
adminRouter.get("/bookings", authAdmin, getAllBookings);
adminRouter.delete("/bookings/:id", authAdmin, deleteBooking);
adminRouter.put("/bookings/:id/status", authAdmin, updateBookingStatus);

export default adminRouter;