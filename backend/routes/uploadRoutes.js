import express from "express";
import multer from "multer";
import path from "path";

const router = express.Router();

// Cấu hình nơi lưu ảnh
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

// Route upload ảnh
router.post("/", upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.json({ success: false, message: "Không có file được tải lên" });
  }

  const imageUrl = `http://localhost:4000/uploads/${req.file.filename}`;
  res.json({ success: true, imageUrl });
});

export default router;
