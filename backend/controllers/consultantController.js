import Consultant from "../models/consultantModel.js";
import { v2 as cloudinary } from "cloudinary";

export const addConsultant = async (req, res) => {
  try {
    const { name, position, category, email, phone } = req.body;
    let imageUrl = "";

    if (req.file) {
      const upload = await cloudinary.uploader.upload(req.file.path, {
        folder: "consultants",
      });
      imageUrl = upload.secure_url;
    }

    const consultant = await Consultant.create({
      name,
      position,
      category,
      email,
      phone,
      image: imageUrl,
    });

    res.json({ success: true, consultant });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Lỗi server" });
  }
};

// Lấy danh sách
export const getConsultants = async (req, res) => {
  try {
    const consultants = await Consultant.find().sort({ createdAt: -1 });
    res.json({ success: true, consultants });
  } catch (error) {
    res.status(500).json({ success: false, message: "Lỗi khi lấy danh sách" });
  }
};

// 📍 Sửa
export const updateConsultant = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, position, category, email, phone } = req.body;

    let updateData = { name, position, category, email, phone };

    // Nếu có file ảnh mới
    if (req.file) {
      const upload = await cloudinary.uploader.upload(req.file.path, {
        folder: "consultants",
      });
      updateData.image = upload.secure_url;
    }

    const updated = await Consultant.findByIdAndUpdate(id, updateData, { new: true });
    res.json({ success: true, consultant: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: "Không thể cập nhật" });
  }
};

// 📍 Xóa
export const deleteConsultant = async (req, res) => {
  try {
    const { id } = req.params;
    await Consultant.findByIdAndDelete(id);
    res.json({ success: true, message: "Đã xóa tư vấn viên" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Không thể xóa" });
  }
};
