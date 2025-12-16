import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import provinceData from "../data/provinces.json";
import { AppContext } from "../context/AppContext";

const BookingForm = () => {
  const { backendUrl, userData } = useContext(AppContext);
  const [isLoading, setIsLoading] = useState(false);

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
  useEffect(() => {
    if (form.province) {
      const selected = provinceData.find((p) => p.name === form.province);
      setDealers(selected ? selected.dealers : []);
    } else {
      setDealers([]);
    }
  }, [form.province]);
  useEffect(() => {
    if (userData) {
      setForm((prev) => ({
        ...prev,
        fullName: prev.fullName || userData.name || "",
        email: prev.email || userData.email || "",
      }));
    }
  }, [userData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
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
      setIsLoading(true);

      const payload = {
        ...form,
        userId: userData?._id || null,
      };

      const res = await axios.post(`${backendUrl}/api/bookings`, payload, {
        headers: { token },
      });

      if (res.data.success) {
        toast.success("Đặt lịch thành công! Vui lòng kiểm tra email xác nhận.");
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
      console.error(" Lỗi khi gửi đặt lịch:", err);
      toast.error("Đã xảy ra lỗi khi đặt lịch. Vui lòng thử lại!");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: "url('/toyota-bg.jpg')" }}
    >
      <div className="bg-white/90 backdrop-blur-md shadow-xl rounded-xl p-8 max-w-xl w-full lg:ml-24 lg:mr-auto my-10">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          ĐẶT LỊCH HẸN DỊCH VỤ
        </h2>

        <form onSubmit={handleSubmit}>
          <label className="font-semibold block mb-1">Loại dịch vụ *</label>
          <select
            className="border p-2 w-full mb-4 rounded focus:outline-red-500"
            value={form.serviceType}
            onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
          >
            <option value="">-- Chọn dịch vụ --</option>
            <option value="Bảo hành">Bảo hành</option>
            <option value="Bảo dưỡng">Bảo dưỡng</option>
            <option value="Kiểm tra">Kiểm tra</option>
          </select>
          <label className="font-semibold block mb-1">Biển số xe *</label>
          <input
            type="text"
            className="border p-2 w-full mb-4 rounded focus:outline-red-500"
            value={form.licensePlate}
            onChange={(e) => setForm({ ...form, licensePlate: e.target.value })}
            placeholder="VD: 51A-123.45"
          />
          <label className="font-semibold block mb-1">Họ và tên *</label>
          <input
            type="text"
            className="border p-2 w-full mb-4 rounded focus:outline-red-500"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Nhập họ tên"
          />
          <label className="font-semibold block mb-1">Email *</label>
          <input
            type="email"
            className="border p-2 w-full mb-4 rounded focus:outline-red-500"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="VD: example@gmail.com"
          />
          <label className="font-semibold block mb-1">Số điện thoại *</label>
          <input
            type="text"
            className="border p-2 w-full mb-4 rounded focus:outline-red-500"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="VD: 090xxxxxxx"
          />
          <label className="font-semibold block mb-1">Tỉnh / Thành phố *</label>
          <select
            className="border p-2 w-full mb-4 rounded focus:outline-red-500"
            value={form.province}
            onChange={(e) => setForm({ ...form, province: e.target.value })}
          >
            <option value="">-- Chọn tỉnh/thành --</option>
            {provinceData.map((p) => (
              <option key={p.name} value={p.name}>{p.name}</option>
            ))}
          </select>
          <label className="font-semibold block mb-1">Đại lý *</label>
          <select
            className="border p-2 w-full mb-4 rounded focus:outline-red-500 disabled:bg-gray-100"
            value={form.dealer}
            onChange={(e) => setForm({ ...form, dealer: e.target.value })}
            disabled={!form.province}
          >
            <option value="">-- Chọn đại lý --</option>
            {dealers.map((d, i) => (
              <option key={i} value={d}>{d}</option>
            ))}
          </select>
          <label className="font-semibold block mb-1">Ngày dự kiến *</label>
          <input
            type="date"
            className="border p-2 w-full mb-4 rounded focus:outline-red-500"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
          <div className="space-y-2 mb-6 text-sm">
            <label className="flex items-start text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                className="mt-1 mr-2 accent-red-600"
                checked={form.agree1}
                onChange={(e) => setForm({ ...form, agree1: e.target.checked })}
              />
              <span>Tôi xác nhận cung cấp thông tin cá nhân để liên hệ với Toyota Việt Nam.</span>
            </label>
            <label className="flex items-start text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                className="mt-1 mr-2 accent-red-600"
                checked={form.agree2}
                onChange={(e) => setForm({ ...form, agree2: e.target.checked })}
              />
              <span>
                Tôi đồng ý với{" "}
                <a href="#" className="text-red-600 underline font-semibold hover:text-red-800">
                  quy định và chính sách
                </a>.
              </span>
            </label>
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 rounded-lg text-white font-bold transition-all flex justify-center items-center shadow-md ${
              isLoading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-red-600 hover:bg-red-700 hover:shadow-lg transform active:scale-95"
            }`}
          >
            {isLoading ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                ĐANG XỬ LÝ...
              </>
            ) : (
              "XÁC NHẬN ĐẶT LỊCH HẸN"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;