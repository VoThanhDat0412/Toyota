import { useLocation } from "react-router-dom";
import { useState, useContext, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";

const ContactConsultant = () => {
  const { state } = useLocation();
  const consultant = state?.consultant || null;
  const { backendUrl, currentUser } = useContext(AppContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name || "");
      setEmail(currentUser.email || "");
    }
  }, [currentUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!consultant) {
      toast.error("Không xác định được tư vấn viên!");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(`${backendUrl}/api/contacts`, {
        name,
        email,
        phone,
        message: `Liên hệ tư vấn viên: ${consultant.name}\n\n${message}`,
      });

      if (res.data.success) {
        toast.success("Yêu cầu tư vấn đã được gửi thành công!");
        setPhone("");
        setMessage("");
      } else {
        toast.error(res.data.message || "Gửi yêu cầu thất bại!");
      }
    } catch (err) {
      console.error(err);
      toast.error("Không thể kết nối đến máy chủ!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      {/* Banner */}
      <div className="relative w-full h-[300px]">
        <img
          src={assets.xetoyota}
          alt="Liên hệ tư vấn"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white bg-black/40">
          <h1 className="text-4xl font-bold mb-3">YÊU CẦU TƯ VẤN</h1>
          {consultant && (
            <p className="text-xl font-semibold">
              Liên hệ với {consultant.name}
            </p>
          )}
        </div>
      </div>

      {/* Form liên hệ */}
      <div className="max-w-3xl mx-auto bg-white mt-10 p-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">
          Gửi yêu cầu của bạn
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Họ và tên */}
          <div className="flex flex-col">
            <label className="font-medium mb-1">Họ và tên *</label>
            <input
              type="text"
              className={`border rounded-lg px-4 py-2 ${
                currentUser
                  ? "bg-gray-100 cursor-not-allowed"
                  : "focus:ring-2 focus:ring-red-500"
              }`}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nhập họ tên của bạn"
              required
              readOnly={!!currentUser}
            />
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label className="font-medium mb-1">Email *</label>
            <input
              type="email"
              className={`border rounded-lg px-4 py-2 ${
                currentUser
                  ? "bg-gray-100 cursor-not-allowed"
                  : "focus:ring-2 focus:ring-red-500"
              }`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Nhập email của bạn"
              required
              readOnly={!!currentUser}
            />
          </div>

          {/* Số điện thoại */}
          <div className="flex flex-col">
            <label className="font-medium mb-1">Số điện thoại *</label>
            <input
              type="text"
              className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-500"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Nhập số điện thoại của bạn"
              required
            />
          </div>

          {/* Nội dung */}
          <div className="flex flex-col">
            <label className="font-medium mb-1">Nội dung yêu cầu</label>
            <textarea
              rows={4}
              className="border rounded-lg px-4 py-2 resize-none focus:ring-2 focus:ring-red-500"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Nhập nội dung cần tư vấn (nếu có)"
            />
          </div>

          {/* Nút gửi */}
          <button
            type="submit"
            disabled={loading}
            className={`mt-4 bg-red-600 text-white font-semibold py-3 rounded-lg hover:bg-red-700 transition ${
              loading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Đang gửi..." : "Gửi yêu cầu"}
          </button>
        </form>

        <p className="text-sm text-gray-600 mt-3">
          Quý khách vui lòng điền đầy đủ thông tin có dấu * để được hỗ trợ nhanh nhất.
        </p>
      </div>
    </div>
  );
};

export default ContactConsultant;
