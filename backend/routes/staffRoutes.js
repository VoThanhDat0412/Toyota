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
  staffDashboard, // ✅ Đã import
  completeJob     // ✅ Đã import
} from "../controllers/staffController.js";

// Import các middleware bảo vệ
import authStaff from "../middleware/authStaff.js"; 
import authAdmin from "../middleware/authAdmin.js";
import upload from "../middleware/uploadCloudinary.js";

const router = express.Router();

/* ===========================
   STAFF ZONE (Dành cho nhân viên)
   =========================== */

/* 1. Staff login */
router.post("/login", loginStaff);

/* 2. Lấy hồ sơ nhân viên */
router.get("/profile", authStaff, getStaffProfile);

/* 3. Lấy danh sách job của nhân viên (Cũ) */
router.get("/jobs", authStaff, getStaffJobs);

/* 4. Nhân viên cập nhật trạng thái job (Cũ) */
router.put("/job/update", authStaff, updateStaffJob);

/* 5. Gửi email cho khách khi job done */
router.post("/job/notify-done", authStaff, notifyCustomerDone);

/* 6. 👇 LẤY DỮ LIỆU DASHBOARD (MỚI) 👇 */
// Sửa staffRouter -> router
router.get('/dashboard', authStaff, staffDashboard);

/* 7. 👇 HOÀN THÀNH CÔNG VIỆC (MỚI) 👇 */
// Sửa staffRouter -> router
router.put('/complete-job', authStaff, completeJob);


/* ===========================
   ADMIN ZONE (Dành cho Admin quản lý nhân viên)
   =========================== */

/* Admin thêm nhân viên (có upload ảnh) */
router.post("/add", authAdmin, upload.single("image"), addStaff);

/* Admin lấy danh sách nhân viên */
router.get("/list", authAdmin, listStaff);

/* Admin cập nhật nhân viên */
router.post("/update", authAdmin, upload.single("image"), updateStaff);

/* Admin xóa nhân viên */
router.delete("/delete/:id", authAdmin, deleteStaff);

/* EXPORT */
export default router;