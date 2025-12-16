import express from "express";
import {
  loginStaff,
  getStaffJobs,
  updateStaffJob,
  getStaffProfile,
  notifyCustomerDone,
  addStaff,
  listStaff,
  updateStaff,
  deleteStaff,
  staffDashboard, 
  completeJob,
  updateStaffProfile 
} from "../controllers/staffController.js";
import authStaff from "../middleware/authStaff.js"; 
import authAdmin from "../middleware/authAdmin.js";
import upload from "../middleware/uploadCloudinary.js";

const router = express.Router();
/* STAFF */
router.post("/login", loginStaff);
router.get("/profile", authStaff, getStaffProfile);
router.get("/jobs", authStaff, getStaffJobs);
router.put("/job/update", authStaff, updateStaffJob);
router.post("/job/notify-done", authStaff, notifyCustomerDone);
router.get('/dashboard', authStaff, staffDashboard);
router.put('/complete-job', authStaff, completeJob);
router.post('/update-profile', authStaff, upload.single('image'), updateStaffProfile);
/* ADMIN*/
router.post("/add", authAdmin, upload.single("image"), addStaff);
router.get("/list", authAdmin, listStaff);
router.post("/update", authAdmin, upload.single("image"), updateStaff);
router.delete("/delete/:id", authAdmin, deleteStaff);

export default router;