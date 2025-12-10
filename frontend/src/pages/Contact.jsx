import { useState, useContext, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { AppContext } from "../context/AppContext";

const Contact = () => {
  const { backendUrl, currentUser } = useContext(AppContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [agree, setAgree] = useState(true);
  const [loading, setLoading] = useState(false);

  // ✅ Tự động điền thông tin người dùng đăng nhập
  useEffect(() => {
    if (currentUser) {
      setEmail(currentUser.email || "");
      setName(currentUser.name || "");
    }
  }, [currentUser]);

  // ✅ Gửi form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!agree) {
      toast.error("Vui lòng đồng ý với chính sách bảo mật thông tin.");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(`${backendUrl}/api/contacts`, {
        name,
        email,
        phone,
        message,
      });

      if (res.data.success) {
        toast.success("Gửi yêu cầu thành công!");
        setPhone("");
        setMessage("");
      } else {
        toast.error(res.data.message || "Gửi thất bại!");
      }
    } catch (err) {
      console.error(err);
      toast.error("Không thể kết nối đến máy chủ!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* 🗺️ BẢN ĐỒ GOOGLE MAP - TOYOTA ĐÔNG SÀI GÒN */}
      <div className="w-full h-[450px]">
        <iframe
          title="Bản đồ Toyota Đông Sài Gòn"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.1544798729173!2d106.75299787572926!3d10.810110792301078!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752a7025f78a95%3A0x594f755a61361da7!2sToyota%20%C4%90%C3%B4ng%20S%C3%A0i%20G%C3%B2n!5e0!3m2!1svi!2s!4v1731388422424!5m2!1svi!2s"
          className="w-full h-full border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      {/* 📋 FORM LIÊN HỆ */}
      <div className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-center text-3xl font-bold text-gray-800 mb-8">
          LIÊN HỆ VỚI CHÚNG TÔI
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Họ và tên */}
          <div className="flex flex-col">
            <label className="font-medium mb-1">Họ và tên</label>
            <input
              type="text"
              className={`border border-gray-300 rounded-lg px-4 py-2 ${
                currentUser ? "bg-gray-100 cursor-not-allowed" : "focus:ring-2 focus:ring-red-500"
              }`}
              placeholder="Nhập họ và tên của bạn"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              readOnly={!!currentUser}
            />
          </div>

          {/* Số điện thoại */}
          <div className="flex flex-col">
            <label className="font-medium mb-1">Số điện thoại</label>
            <input
              type="text"
              className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-500"
              placeholder="Nhập số điện thoại của bạn"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label className="font-medium mb-1">Email</label>
            <input
              type="email"
              className={`border border-gray-300 rounded-lg px-4 py-2 ${
                currentUser ? "bg-gray-100 cursor-not-allowed" : "focus:ring-2 focus:ring-red-500"
              }`}
              placeholder="Nhập email của bạn"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              readOnly={!!currentUser}
            />
          </div>

          {/* Cột trống căn layout */}
          <div></div>

          {/* Nội dung yêu cầu */}
          <div className="flex flex-col md:col-span-2">
            <label className="font-medium mb-1">Yêu cầu của bạn</label>
            <textarea
              className="border border-gray-300 rounded-lg px-4 py-2 min-h-[120px] focus:ring-2 focus:ring-red-500"
              placeholder="Nhập nội dung yêu cầu hoặc thắc mắc..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </div>

          {/* Chính sách */}
          <div className="md:col-span-2 flex items-start gap-2 text-sm mt-2">
            <input
              type="checkbox"
              checked={agree}
              onChange={() => setAgree(!agree)}
              className="mt-1"
            />
            <p>
              Tôi đã đọc và đồng ý với{" "}
              <a href="#" className="text-red-600 hover:underline">
                chính sách bảo mật thông tin
              </a>
              .
            </p>
          </div>

          {/* Nút gửi */}
          <div className="md:col-span-2 flex justify-start mt-4">
            <button
              type="submit"
              disabled={loading}
              className={`bg-red-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-red-700 transition ${
                loading ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {loading ? "Đang gửi..." : "Gửi yêu cầu"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;
