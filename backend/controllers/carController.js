import Car from "../models/carModel.js";

/* ======================================================
   1. Lấy toàn bộ xe (Frontend)
   GET /api/cars
====================================================== */
export const getAllCars = async (req, res) => {
  try {
    const cars = await Car.find().sort({ createdAt: -1 });
    return res.json({ success: true, cars });
  } catch (error) {
    console.error("❌ getAllCars:", error);
    return res.status(500).json({ success: false, message: "Lỗi server" });
  }
};

/* ======================================================
   2. Lấy xe theo ID (Frontend)
   GET /api/cars/:id
====================================================== */
export const getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) {
      return res.status(404).json({ success: false, message: "Xe không tồn tại" });
    }
    return res.json({ success: true, car });
  } catch (error) {
    console.error("❌ getCarById:", error);
    return res.status(500).json({ success: false, message: "Lỗi server" });
  }
};

/* ======================================================
   3. Lọc xe theo DANH MỤC
   GET /api/cars/category/:category
====================================================== */
export const getCarsByCategory = async (req, res) => {
  try {
    const category = req.params.category;

    const cars = await Car.find({ category }).sort({ createdAt: -1 });

    return res.json({ success: true, cars });
  } catch (error) {
    console.error("❌ getCarsByCategory:", error);
    return res.status(500).json({ success: false, message: "Lỗi server" });
  }
};

/* ======================================================
   4. Lọc theo xuất xứ (origin)
   GET /api/cars/origin/:origin
====================================================== */
export const getCarsByOrigin = async (req, res) => {
  try {
    const origin = req.params.origin;

    const cars = await Car.find({ origin }).sort({ createdAt: -1 });

    return res.json({ success: true, cars });
  } catch (error) {
    console.error("❌ getCarsByOrigin:", error);
    return res.status(500).json({ success: false, message: "Lỗi server" });
  }
};
