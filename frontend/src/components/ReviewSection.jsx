import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AppContext } from "../context/AppContext";
import AddReviewForm from "./AddReviewForm";

const ReviewSection = () => {
  const { backendUrl, token, currentUser, setCurrentUser } = useContext(AppContext);
  const [reviews, setReviews] = useState([]);
  const [replyText, setReplyText] = useState("");
  const [replyingTo, setReplyingTo] = useState(null);
  const [expanded, setExpanded] = useState({});
  const [visibleCount, setVisibleCount] = useState(5); // Số bình luận hiển thị ban đầu
  // Lấy danh sách bình luận
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const { data } = await axios.get(`${backendUrl}/api/review/all`);
        if (data.success) {
          const sorted = data.reviews.sort(
            (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
          );
          setReviews(sorted);
        }
      } catch (error) {
        console.error("Lỗi khi tải bình luận:", error);
      }
    };
    fetchReviews();
  }, [backendUrl]);

  // Khi thêm review mới
  const handleReviewAdded = (newReview) => {
    setReviews((prev) => [newReview, ...prev]);
  };
  // Format ngày
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return `${date.getHours().toString().padStart(2, "0")}:${date
      .getMinutes()
      .toString()
      .padStart(2, "0")} - ${date.getDate().toString().padStart(2, "0")}/${(
        date.getMonth() + 1
      )
        .toString()
        .padStart(2, "0")}/${date.getFullYear()}`;
  };
  // 🔹 Gửi phản hồi (reply)
  const handleReply = async (reviewId, parentReplyId) => {
    if (!replyText.trim()) return;

    try {
      const res = await axios.post(
        `${backendUrl}/api/review/reply`,
        {
          reviewId,
          parentReplyId,
          userName: currentUser?.name || "Khách ẩn danh",
          message: replyText,
        },
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
          },
        }
      );

      if (res.data.success) {
        setReviews((prev) =>
          prev.map((r) => (r._id === reviewId ? res.data.review : r))
        );
        setReplyText("");
        setReplyingTo(null);
        setCurrentUser(res.data.updatedUser || currentUser);
      }
    } catch (error) {
      console.error("Lỗi gửi phản hồi:", error);
    }
  };

  // 🔹 Hiển thị phản hồi lồng nhau
  const renderReplies = (replies, reviewId, level = 1) => (
    <div style={{ marginLeft: level * 20 }}>
      {replies.map((rep) => (
        <div key={rep._id} className="mt-2 bg-gray-50 p-2 rounded">
          <div className="text-sm flex items-center gap-2">
            <strong>{rep.userName}</strong>
            <span className="text-xs text-gray-400">
              {formatDate(rep.createdAt)}
            </span>
          </div>
          <p className="text-sm">{rep.message}</p>

          <button
            onClick={() => setReplyingTo(rep._id)}
            className="text-xs text-blue-500 mt-1"
          >
            Trả lời
          </button>
          {replyingTo === rep._id && (
            <div className="mt-1 flex gap-1">
              <input
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="border px-2 rounded w-full text-sm"
                placeholder="Phản hồi..."
              />
              <button
                onClick={() => handleReply(reviewId, rep._id)}
                className="bg-blue-500 text-white px-2 rounded text-sm"
              >
                Gửi
              </button>
            </div>
          )}

          {rep.replies?.length > 0 &&
            renderReplies(rep.replies, reviewId, level + 1)}
        </div>
      ))}
    </div>
  );

  // 🔹 Danh sách review giới hạn
  const visibleReviews = reviews.slice(0, visibleCount);

  return (
    <div className="p-4 flex flex-col items-center">
      {/* Form thêm review */}
      <AddReviewForm onReviewAdded={handleReviewAdded} />

      {/* Danh sách review */}
      <div className="w-full max-w-2xl mt-6">
        <h2 className="text-blue-600 text-xl font-semibold text-center mb-4">
          Bình luận
        </h2>

        {visibleReviews.map((r) => (
          <div key={r._id} className="border-b pb-4 mt-4">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-3">
                <span className="font-semibold">{r.userName}</span>
                <span className="text-xs text-gray-400">
                  {formatDate(r.createdAt)}
                </span>
              </div>
              <div className="text-yellow-400 text-sm">
                {"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}
              </div>
            </div>

            <p className="italic mt-1">{r.comment}</p>

            <button
              onClick={() => setReplyingTo(r._id)}
              className="text-blue-500 text-sm mt-2 hover:underline"
            >
              Trả lời
            </button>

            {replyingTo === r._id && (
              <div className="flex gap-2 mt-2">
                <input
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="border px-2 py-1 rounded w-full text-sm"
                  placeholder="Phản hồi..."
                />
                <button
                  onClick={() => handleReply(r._id, null)}
                  className="bg-blue-500 text-white px-3 rounded text-sm"
                >
                  Gửi
                </button>
              </div>
            )}

            {r.replies?.length > 0 && (
              <button
                onClick={() =>
                  setExpanded((prev) => ({
                    ...prev,
                    [r._id]: !prev[r._id],
                  }))
                }
                className="text-xs text-gray-500 mt-3 block hover:text-blue-500 transition"
              >
                {expanded[r._id]
                  ? "Ẩn phản hồi"
                  : `Xem ${r.replies.length} phản hồi`}
              </button>
            )}

            {expanded[r._id] && (
              <div className="mt-2">{renderReplies(r.replies, r._id)}</div>
            )}
          </div>
        ))}

        {/* Xem thêm / Ẩn bớt */}
        {visibleCount < reviews.length && (
          <div className="text-center mt-4">
            <button
              onClick={() => setVisibleCount((prev) => prev + 5)}
              className="text-blue-600 hover:text-blue-800 font-medium text-sm"
            >
              Xem thêm
            </button>
          </div>
        )}

        {visibleCount >= reviews.length && reviews.length > 5 && (
          <div className="text-center mt-4">
            <button
              onClick={() => setVisibleCount(5)}
              className="text-blue-600 hover:text-blue-800 font-medium text-sm"
            >
              Ẩn bớt bình luận ▲
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewSection;
