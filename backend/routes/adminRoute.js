import express from 'express';
import { loginAdmin, appointmentsAdmin, appointmentCancel, addDoctor, allDoctors, adminDashboard,getAllBookings,
    deleteBooking, updateBookingStatus
 } from '../controllers/adminController.js';
import { changeAvailablity } from '../controllers/doctorController.js';
import authAdmin from '../middleware/authAdmin.js';
import upload from '../middleware/multer.js';
const adminRouter = express.Router();

adminRouter.post("/login", loginAdmin)
adminRouter.post("/add-doctor", authAdmin, upload.single('image'), addDoctor)
adminRouter.get("/appointments", authAdmin, appointmentsAdmin)
adminRouter.post("/cancel-appointment", authAdmin, appointmentCancel)
adminRouter.get("/all-doctors", authAdmin, allDoctors)
adminRouter.post("/change-availability", authAdmin, changeAvailablity)
adminRouter.get("/dashboard", authAdmin, adminDashboard)
adminRouter.get("/bookings", authAdmin, getAllBookings)
// Lấy toàn bộ lịch hẹn
adminRouter.get("/bookings", authAdmin, getAllBookings);

// Xóa lịch hẹn
adminRouter.delete("/bookings/:id", authAdmin, deleteBooking);

// Cập nhật trạng thái
adminRouter.put("/bookings/:id/status", authAdmin, updateBookingStatus);

export default adminRouter;