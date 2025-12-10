import { useContext, useState } from "react";
import PropTypes from "prop-types";
import axios from "axios";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";

const AddReviewForm = ({ onReviewAdded }) => {
  const { backendUrl, userData, token } = useContext(AppContext);
  const [serviceName, setServiceName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!serviceName || !comment) {
      toast.error("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    try {
      const res = await axios.post(
        `${backendUrl}/api/review/add`,
        {
          userId: userData?._id || null,
          userName: userData?.name || "Khách ẩn danh",
          serviceName,
          rating,
          comment,
        },
        { headers: { token } }
      );

      if (res.data.success) {
        toast.success("Đánh giá thành công!");

        // 🟢 Gửi dữ liệu mới lên ReviewSection
        if (typeof onReviewAdded === "function") {
          onReviewAdded(res.data.review);
        }

        setServiceName("");
        setRating(5);
        setComment("");
      } else {
        toast.error(res.data.message || "Không thể gửi đánh giá!");
      }
    } catch (error) {
      console.error(error);
      toast.error("Lỗi khi gửi đánh giá!");
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 max-w-md w-full text-center">
      <h2 className="text-lg font-semibold text-blue-600 mb-4">
        Viết đánh giá dịch vụ
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          value={serviceName}
          onChange={(e) => setServiceName(e.target.value)}
          placeholder="Tên dịch vụ (VD: rửa xe)"
          className="border px-3 py-2 rounded w-full mb-3 focus:outline-none focus:ring focus:ring-blue-200"
        />

        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="border px-3 py-2 rounded w-full mb-3 focus:outline-none focus:ring focus:ring-blue-200"
        >
          <option value={5}>⭐️⭐️⭐️⭐️⭐️ - Rất hài lòng</option>
          <option value={4}>⭐️⭐️⭐️⭐️ - Hài lòng</option>
          <option value={3}>⭐️⭐️⭐️ - Bình thường</option>
          <option value={2}>⭐️⭐️ - Chưa tốt</option>
          <option value={1}>⭐️ - Rất tệ</option>
        </select>

        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Nhập bình luận của bạn..."
          className="border px-3 py-2 rounded w-full mb-3 h-24 resize-none focus:outline-none focus:ring focus:ring-blue-200"
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded w-full transition"
        >
          Gửi đánh giá
        </button>
      </form>
    </div>
  );
};

AddReviewForm.propTypes = {
  onReviewAdded: PropTypes.func,
};

export default AddReviewForm;
