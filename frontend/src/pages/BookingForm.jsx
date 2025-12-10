import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import provinceData from "../data/provinces.json";
import { AppContext } from "../context/AppContext";

const BookingForm = () => {
  const { backendUrl, userData } = useContext(AppContext);

  const [form, setForm] = useState({
    serviceType: "",
    licensePlate: "",
    fullName: userData?.name || "",
    email: userData?.email || "",
    phone: "",
    province: "",
    dealer: "",
    date: "",
    agree1: false,
    agree2: false,
  });

  const [dealers, setDealers] = useState([]);

  // 🔹 Khi chọn tỉnh -> cập nhật danh sách đại lý
  useEffect(() => {
    if (form.province) {
      const selected = provinceData.find((p) => p.name === form.province);
      setDealers(selected ? selected.dealers : []);
    } else {
      setDealers([]);
    }
  }, [form.province]);

  // 🔹 Xử lý gửi form đặt lịch
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Kiểm tra điều kiện
    if (!form.agree1 || !form.agree2) {
      toast.error("Vui lòng đồng ý với các điều khoản trước khi gửi!");
      return;
    }

    if (
      !form.serviceType ||
      !form.licensePlate ||
      !form.fullName ||
      !form.phone ||
      !form.province ||
      !form.dealer ||
      !form.date
    ) {
      toast.error("Vui lòng điền đầy đủ thông tin bắt buộc!");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Vui lòng đăng nhập trước khi đặt lịch!");
        return;
      }

      const payload = {
        ...form,
        userId: userData?._id || null,
      };

      // 🟢 Gửi request lên backend
      const res = await axios.post(`${backendUrl}/api/bookings`, payload, {
        headers: { token },
      });

      if (res.data.success) {
        toast.success("🎉 Đặt lịch thành công! Thông tin chi tiết đã được gửi qua email.");

        // ✅ Reset form
        setForm({
          serviceType: "",
          licensePlate: "",
          fullName: userData?.name || "",
          email: userData?.email || "",
          phone: "",
          province: "",
          dealer: "",
          date: "",
          agree1: false,
          agree2: false,
        });
        setDealers([]);
      } else {
        toast.error(res.data.message || "Không thể đặt lịch.");
      }
    } catch (err) {
      console.error("❌ Lỗi khi gửi đặt lịch:", err);
      toast.error("Đã xảy ra lỗi khi đặt lịch. Vui lòng thử lại!");
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: "url('/toyota-bg.jpg')" }}
    >
      <div className="bg-white/90 backdrop-blur-md shadow-xl rounded-xl p-8 max-w-xl w-full lg:ml-24 lg:mr-auto">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          ĐẶT LỊCH HẸN DỊCH VỤ
        </h2>

        <form onSubmit={handleSubmit}>
          {/* Loại dịch vụ */}
          <label className="font-semibold">Loại dịch vụ *</label>
          <select
            className="border p-2 w-full mb-4 rounded"
            value={form.serviceType}
            onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
          >
            <option value="">-- Chọn dịch vụ --</option>
            <option value="Bảo hành">Bảo hành</option>
            <option value="Bảo dưỡng">Bảo dưỡng</option>
            <option value="Kiểm tra">Kiểm tra</option>
          </select>

          {/* Biển số */}
          <label className="font-semibold">Biển số xe *</label>
          <input
            type="text"
            className="border p-2 w-full mb-4 rounded"
            value={form.licensePlate}
            onChange={(e) => setForm({ ...form, licensePlate: e.target.value })}
            placeholder="VD: 51A-123.45"
          />

          {/* Họ tên */}
          <label className="font-semibold">Họ và tên *</label>
          <input
            type="text"
            className="border p-2 w-full mb-4 rounded"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Nhập họ tên"
          />

          {/* Email */}
          <label className="font-semibold">Email *</label>
          <input
            type="email"
            className="border p-2 w-full mb-4 rounded"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="VD: example@gmail.com"
          />

          {/* Số điện thoại */}
          <label className="font-semibold">Số điện thoại *</label>
          <input
            type="text"
            className="border p-2 w-full mb-4 rounded"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="VD: 090xxxxxxx"
          />

          {/* Tỉnh / Thành phố */}
          <label className="font-semibold">Tỉnh / Thành phố *</label>
          <select
            className="border p-2 w-full mb-4 rounded"
            value={form.province}
            onChange={(e) => setForm({ ...form, province: e.target.value })}
          >
            <option value="">-- Chọn tỉnh/thành --</option>
            {provinceData.map((p) => (
              <option key={p.name}>{p.name}</option>
            ))}
          </select>

          {/* Đại lý */}
          <label className="font-semibold">Đại lý *</label>
          <select
            className="border p-2 w-full mb-4 rounded"
            value={form.dealer}
            onChange={(e) => setForm({ ...form, dealer: e.target.value })}
            disabled={!form.province}
          >
            <option value="">-- Chọn đại lý --</option>
            {dealers.map((d, i) => (
              <option key={i}>{d}</option>
            ))}
          </select>

          {/* Ngày dự kiến */}
          <label className="font-semibold">Ngày dự kiến *</label>
          <input
            type="date"
            className="border p-2 w-full mb-4 rounded"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />

          {/* Checkbox điều khoản */}
          <div className="space-y-2 mb-4 text-sm">
            <label className="block text-gray-700">
              <input
                type="checkbox"
                className="mr-2"
                checked={form.agree1}
                onChange={(e) => setForm({ ...form, agree1: e.target.checked })}
              />
              Tôi xác nhận cung cấp thông tin cá nhân để liên hệ với Toyota Việt Nam.
            </label>
            <label className="block text-gray-700">
              <input
                type="checkbox"
                className="mr-2"
                checked={form.agree2}
                onChange={(e) => setForm({ ...form, agree2: e.target.checked })}
              />
              Tôi đồng ý với{" "}
              <a href="#" className="text-red-600 underline font-semibold">
                quy định và chính sách
              </a>.
            </label>
          </div>

          {/* Nút gửi */}
          <button
            type="submit"
            className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition"
          >
            XÁC NHẬN ĐẶT LỊCH HẸN
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;
