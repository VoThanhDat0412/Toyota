import Car from "../models/carModel.js";
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

/**
 * Helper: upload file to cloudinary then remove local file (if exists)
 */
const uploadToCloudinary = async (filePath) => {
  const upload = await cloudinary.uploader.upload(filePath, { folder: "cars" });
  // try to remove local uploaded temp file if exists
  try { fs.unlinkSync(filePath); } catch (e) { /* ignore */ }
  return upload.secure_url;
};

/* ======================================================
   1. Create Car (Admin)
   Endpoint: POST /api/admin/cars
   - expects multipart/form-data with field "image"
====================================================== */
export const adminCreateCar = async (req, res) => {
  try {
    // image required
    if (!req.file) {
      return res.status(400).json({ success: false, message: "Thiếu ảnh chính" });
    }
    const imageUrl = await uploadToCloudinary(req.file.path);

    const {
      name,
      category,
      origin,
      bodyStyle,
      transmission,
      fuel,
      seats,
      price,
    } = req.body;

    // validate
    if (!name || !category || !origin || !bodyStyle || !transmission || !fuel || !seats || !price) {
      return res.status(400).json({ success: false, message: "Thiếu thông tin bắt buộc" });
    }

    const car = await Car.create({
      name,
      image: imageUrl,
      category,
      origin,
      bodyStyle,
      transmission,
      fuel,
      seats: Number(seats),
      price: Number(price),
    });

    return res.status(201).json({ success: true, car });
  } catch (error) {
    console.error("❌ adminCreateCar:", error);
    return res.status(500).json({ success: false, message: "Lỗi server" });
  }
};

/* ======================================================
   2. Get all cars (Admin)
   Endpoint: GET /api/admin/cars
====================================================== */
export const adminGetCars = async (req, res) => {
  try {
    const cars = await Car.find().sort({ createdAt: -1 });
    return res.json({ success: true, cars });
  } catch (error) {
    console.error("❌ adminGetCars:", error);
    return res.status(500).json({ success: false, message: "Lỗi server" });
  }
};

/* ======================================================
   3. Get car by id (Admin)
   Endpoint: GET /api/admin/cars/:id
====================================================== */
export const adminGetCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) return res.status(404).json({ success: false, message: "Xe không tồn tại" });
    return res.json({ success: true, car });
  } catch (error) {
    console.error("❌ adminGetCarById:", error);
    return res.status(500).json({ success: false, message: "Lỗi server" });
  }
};

/* ======================================================
   4. Update car (Admin)
   Endpoint: PUT /api/admin/cars/:id
   - accepts multipart/form-data optionally with "image"
   - any sent field in body will be updated (seats/price casted to Number)
====================================================== */
export const adminUpdateCar = async (req, res) => {
  try {
    const updateData = { ...req.body };

    // if file uploaded, replace image
    if (req.file) {
      const imageUrl = await uploadToCloudinary(req.file.path);
      updateData.image = imageUrl;
    }

    if (updateData.seats) updateData.seats = Number(updateData.seats);
    if (updateData.price) updateData.price = Number(updateData.price);

    const car = await Car.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });
    if (!car) return res.status(404).json({ success: false, message: "Xe không tồn tại" });

    return res.json({ success: true, car });
  } catch (error) {
    console.error("❌ adminUpdateCar:", error);
    return res.status(500).json({ success: false, message: "Lỗi server" });
  }
};

/* ======================================================
   5. Delete car (Admin)
   Endpoint: DELETE /api/admin/cars/:id
====================================================== */
export const adminDeleteCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id);
    if (!car) return res.status(404).json({ success: false, message: "Xe không tồn tại" });
    return res.json({ success: true, message: "Xóa xe thành công" });
  } catch (error) {
    console.error("❌ adminDeleteCar:", error);
    return res.status(500).json({ success: false, message: "Lỗi server" });
  }
};

/* ======================================================
/* ======================================================
   6. Get cars by category (optional admin filter)
   Endpoint: GET /api/admin/cars/category/:category
====================================================== */
export const adminGetCarsByCategory = async (req, res) => {
  try {
    const cars = await Car.find({ category: req.params.category }).sort({ createdAt: -1 });
    return res.json({ success: true, cars });
  } catch (error) {
    console.error("❌ adminGetCarsByCategory:", error);
    return res.status(500).json({ success: false, message: "Lỗi server" });
  }
};
