import express from "express";
import {
  createContact,
  getAllContacts,
  getContactsByConsultant,
  deleteContact,
} from "../controllers/contactController.js";

const router = express.Router();

router.post("/", createContact); // Gửi form liên hệ
router.get("/", getAllContacts); // Lấy tất cả liên hệ
router.get("/consultant/:consultantId", getContactsByConsultant); // Lọc theo tư vấn viên
router.delete("/:id", deleteContact); // Xóa liên hệ

export default router;
