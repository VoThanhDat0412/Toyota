import express from "express";
import multer from "multer";
import { addConsultant, getConsultants, updateConsultant, deleteConsultant } from "../controllers/consultantController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// thêm tư vấn viên
router.post("/add", upload.single("image"), addConsultant);

// lấy danh sách tư vấn viên
router.get("/", getConsultants);

// sửa tư vấn viên
router.put("/:id", upload.single("image"), updateConsultant);

// xóa tư vấn viên
router.delete("/:id", deleteConsultant);

export default router;
