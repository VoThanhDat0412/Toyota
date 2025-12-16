import Car from "../models/carModel.js";
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

const uploadToCloudinary = async (filePath) => {
  const upload = await cloudinary.uploader.upload(filePath, { folder: "cars" });
  try { fs.unlinkSync(filePath); } catch (e) {}
  return upload.secure_url;
};


export const adminCreateCar = async (req, res) => {
  try {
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

export const adminGetCars = async (req, res) => {
  try {
    const cars = await Car.find().sort({ createdAt: -1 });
    return res.json({ success: true, cars });
  } catch (error) {
    console.error("❌ adminGetCars:", error);
    return res.status(500).json({ success: false, message: "Lỗi server" });
  }
};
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

export const adminGetCarsByCategory = async (req, res) => {
  try {
    const cars = await Car.find({ category: req.params.category }).sort({ createdAt: -1 });
    return res.json({ success: true, cars });
  } catch (error) {
    console.error("❌ adminGetCarsByCategory:", error);
    return res.status(500).json({ success: false, message: "Lỗi server" });
  }
};
