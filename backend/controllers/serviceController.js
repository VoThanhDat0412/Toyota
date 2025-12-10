import Service from "../models/serviceModel.js";
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

/* ==========================
   🟢 Lấy danh sách dịch vụ (Admin + Public + Tìm kiếm)
========================== */
export const listServices = async (req, res) => {
  try {
    const { q, limit } = req.query;
    const query = {};

    // Nếu có từ khóa tìm kiếm
    if (q && q.trim()) {
      query.$or = [
        { name: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } },
        { tags: { $regex: q, $options: "i" } },
      ];
    }

    // Lấy danh sách dịch vụ (giới hạn và sắp xếp theo thời gian tạo)
    const services = await Service.find(query)
      .sort({ createdAt: -1 })
      .limit(Number(limit) || 100);

    res.json({ success: true, services });
  } catch (err) {
    console.error("❌ Lỗi khi lấy danh sách dịch vụ:", err);
    res.status(500).json({
      success: false,
      message: "Lỗi server khi lấy danh sách dịch vụ",
      error: err.message,
    });
  }
};

/* ==========================
   🟢 Thêm dịch vụ (Upload ảnh lên Cloudinary)
========================== */
export const addService = async (req, res) => {
  try {
    const { name, description, price, duration, tags } = req.body;
    const file = req.file;

    if (!name || !price) {
      return res.json({
        success: false,
        message: "Thiếu tên hoặc giá dịch vụ!",
      });
    }

    let imageUrl = "";
    if (file) {
      // 🔹 Upload ảnh lên Cloudinary
      const uploadResult = await cloudinary.uploader.upload(file.path, {
        folder: "services",
      });
      imageUrl = uploadResult.secure_url;

      // 🔹 Xóa file tạm sau khi upload
      fs.unlinkSync(file.path);
    }

    // 🔹 Tạo dịch vụ mới
    const newService = new Service({
      name,
      description,
      price,
      duration,
      tags,
      image: imageUrl,
    });

    await newService.save();

    res.json({
      success: true,
      message: "✅ Thêm dịch vụ thành công!",
      service: newService,
    });
  } catch (err) {
    console.error("❌ Lỗi khi thêm dịch vụ:", err);
    res.status(500).json({
      success: false,
      message: "Lỗi server khi thêm dịch vụ",
      error: err.message,
    });
  }
};

/* ==========================
   🟢 Cập nhật dịch vụ (nếu có upload ảnh mới thì cập nhật)
========================== */
export const updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const file = req.file;
    let updateData = { ...req.body };

    // Nếu có ảnh mới → upload lên Cloudinary
    if (file) {
      const uploadResult = await cloudinary.uploader.upload(file.path, {
        folder: "services",
      });
      updateData.image = uploadResult.secure_url;
      fs.unlinkSync(file.path);
    }

    const updated = await Service.findByIdAndUpdate(id, updateData, { new: true });
    if (!updated) {
      return res.json({ success: false, message: "Không tìm thấy dịch vụ!" });
    }

    res.json({
      success: true,
      message: "✅ Cập nhật dịch vụ thành công!",
      service: updated,
    });
  } catch (err) {
    console.error("❌ Lỗi cập nhật dịch vụ:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ==========================
   🟢 Xóa dịch vụ
========================== */
export const deleteService = async (req, res) => {
  try {
    const { id } = req.params;
    await Service.findByIdAndDelete(id);
    res.json({ success: true, message: "🗑️ Xóa dịch vụ thành công!" });
  } catch (err) {
    console.error("❌ Lỗi xóa dịch vụ:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ==========================
   🟢 Lấy tất cả dịch vụ (Public)
========================== */
export const getAllServices = async (req, res) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, services });
  } catch (error) {
    console.error("❌ Lỗi khi lấy danh sách dịch vụ:", error);
    res.status(500).json({
      success: false,
      message: "Không thể tải danh sách dịch vụ!",
    });
  }
};

/* ==========================
   🟢 Upload ảnh riêng (nếu muốn upload riêng ảnh)
========================== */
export const uploadImage = async (req, res) => {
  try {
    const file = req.file;
    if (!file)
      return res.json({ success: false, message: "Không có file tải lên" });

    const result = await cloudinary.uploader.upload(file.path, {
      folder: "services",
    });
    fs.unlinkSync(file.path);

    res.json({ success: true, imageUrl: result.secure_url });
  } catch (err) {
    console.error("❌ Upload thất bại:", err);
    res.status(500).json({ success: false, message: "Upload failed" });
  }
};

/* ==========================
   🔍 Tìm kiếm dịch vụ theo tên (cho thanh tìm kiếm Navbar)
========================== */
export const searchService = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query || query.trim() === "") {
      return res.json({ success: true, data: [] });
    }

    const regex = new RegExp(query, "i"); // không phân biệt hoa thường
    const services = await Service.find({ name: { $regex: regex } }).limit(10);

    res.json({ success: true, data: services });
  } catch (err) {
    console.error("❌ Lỗi khi tìm kiếm dịch vụ:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};
