import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AppContext } from "../context/AppContext"; 

const BookingHistory = () => {
  const { backendUrl, token } = useContext(AppContext); 
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get(`${backendUrl}/api/bookings/my`, {
          headers: { token },
        });
        console.log("📦 Dữ liệu:", res.data);
        const data = Array.isArray(res.data) ? res.data : res.data.data;
        setBookings(data || []);
      } catch (err) {
        console.error("Lỗi khi tải lịch hẹn:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, [backendUrl, token]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Chờ xác nhận":
        return "text-orange-500 font-semibold";
      case "Đã xác nhận":
        return "text-green-600 font-semibold";
      case "Hoàn thành":
        return "text-blue-600 font-semibold";
      case "Hủy":
        return "text-red-600 font-semibold";
      default:
        return "text-gray-500";
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn hủy lịch hẹn này?")) return;
    try {
      await axios.delete(`${backendUrl}/api/bookings/${id}`, {
        headers: { token },
      });
      setBookings((prev) => prev.filter((b) => b._id !== id));
    } catch (err) {
      console.error("Lỗi khi xóa:", err);
    }
  };

  return (
    <div
      className="w-screen min-h-screen flex flex-col items-center justify-start py-10 bg-cover bg-center"
      style={{ backgroundImage: "url('/toyota-bg1.jpg')" }}
    >
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 animate-slideDown">
        <h2 className="text-3xl font-bold mb-6 text-center text-rose-500 drop-shadow">
          Lịch sử dịch vụ
        </h2>

        {loading ? (
          <p className="text-center text-gray-600">Đang tải dữ liệu...</p>
        ) : (
          <div className="overflow-x-auto bg-white/90 shadow-xl rounded-lg border border-gray-200">
            <table className="w-full">
              <thead className="bg-gray-100 text-left">
                <tr>
                  <th className="p-3">Dịch vụ</th>
                  <th className="p-3">Tên KH</th>
                  <th className="p-3">Biển số</th>
                  <th className="p-3">SĐT</th>
                  <th className="p-3">Đại lý</th>
                  <th className="p-3">Ngày</th>
                  <th className="p-3">Trạng thái</th>
                  <th className="p-3 text-center">Hành động</th>
                </tr>
              </thead>
              <tbody>
                {bookings.length > 0 ? (
                  bookings.map((b, i) => (
                    <tr
                      key={b._id}
                      className="border-t hover:bg-gray-50 transition-all duration-200"
                      style={{ animationDelay: `${i * 0.05}s` }}
                    >
                      <td className="p-3">{b.serviceType}</td>
                      <td className="p-3">{b.fullName}</td>
                      <td className="p-3">{b.licensePlate}</td>
                      <td className="p-3">{b.phone}</td>
                      <td className="p-3">{b.dealer}</td>
                      <td className="p-3">
                        {b.date
                          ? new Date(b.date).toLocaleDateString("vi-VN")
                          : "-"}
                      </td>
                      <td className={`p-3 ${getStatusColor(b.status)}`}>
                        {b.status || "Chờ xác nhận"}
                      </td>
                      <td className="p-3 text-center">
                        {b.status === "Chờ xác nhận" ? (
                          <button
                            onClick={() => handleDelete(b._id)}
                            className="text-red-600 hover:underline"
                          >
                            Hủy
                          </button>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="text-center p-4 text-gray-500">
                      Bạn chưa có lịch hẹn nào.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <style>
        {`
          @keyframes slideDown {
            from { opacity: 0; transform: translateY(-20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-slideDown { animation: slideDown 0.7s ease-out forwards; }
        `}
      </style>
    </div>
  );
};

export default BookingHistory;
