import express from "express";
import {
  addReview,
  getAllReviews,
  getTopReviews,
  addReply,
} from "../controllers/reviewController.js";

const router = express.Router();

// 🟢 Lấy tất cả đánh giá
router.get("/all", getAllReviews);

// 🟢 Lấy đánh giá tốt (rating ≥ 4)
router.get("/top", getTopReviews);

// 🟢 Thêm đánh giá
router.post("/add", addReview);

// 🟢 Trả lời bình luận (nested replies)
router.post("/reply", addReply);

export default router;
