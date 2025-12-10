import reviewModel from "../models/reviewModel.js";
import userModel from "../models/userModel.js";

// 🟢 Thêm đánh giá của khách hàng
export const addReview = async (req, res) => {
  try {
    const { userId, serviceName, rating, comment } = req.body;

    if (!serviceName || !rating || !comment)
      return res.json({ success: false, message: "Thiếu thông tin đánh giá" });

    const user = userId ? await userModel.findById(userId) : null;

    if (!user)
      return res.json({ success: false, message: "Không tìm thấy người dùng" });

    // 🟢 Tạo đối tượng đánh giá mới (cho phép ẩn danh)
    const newReview = new reviewModel({
      userId: user?._id || null,
      userName: user ? user.name : "Khách ẩn danh", // ✅ Nếu không có user -> ẩn danh
      serviceName,
      rating,
      comment,
      replies: [],
    });

    await newReview.save();
    res.json({ success: true, message: "Đánh giá thành công", review: newReview });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// 🟢 Lấy tất cả đánh giá (cho quản lý xem)
export const getAllReviews = async (req, res) => {
  try {
    const reviews = await reviewModel.find().sort({ createdAt: -1 });
    res.json({ success: true, reviews });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// 🟢 Lấy danh sách đánh giá tốt (hiển thị trang chủ)
export const getTopReviews = async (req, res) => {
  try {
    const topReviews = await reviewModel.find({ rating: { $gte: 4 } }).sort({ createdAt: -1 });
    res.json({ success: true, reviews: topReviews });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
export const addReply = async (req, res) => {
  try {
    const { reviewId, parentReplyId, userId, userName, message } = req.body;

    if (!reviewId || !message)
      return res.json({ success: false, message: "Thiếu dữ liệu phản hồi" });

    const review = await reviewModel.findById(reviewId);
    if (!review)
      return res.json({ success: false, message: "Không tìm thấy bình luận" });

    let finalUserName = userName || "Khách ẩn danh";

    // Nếu có userId → lấy tên thật từ DB
    if (userId) {
      const user = await userModel.findById(userId);
      if (user) finalUserName = user.name;
    }

    const newReply = {
      userName: finalUserName,
      message,
      createdAt: new Date(),
      replies: [],
    };

    if (parentReplyId) {
      const stack = [...review.replies];
      while (stack.length) {
        const reply = stack.pop();
        if (reply._id.toString() === parentReplyId) {
          reply.replies.push(newReply);
          break;
        }
        stack.push(...reply.replies);
      }
    } else {
      review.replies.push(newReply);
    }

    await review.save();
    res.json({ success: true, message: "Đã thêm phản hồi", review });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Lỗi server khi thêm phản hồi" });
  }
};
