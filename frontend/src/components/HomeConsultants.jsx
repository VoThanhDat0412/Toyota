import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";


const HomeConsultants = () => {
  const { backendUrl } = useContext(AppContext);
  const [consultants, setConsultants] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchConsultants = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${backendUrl}/api/consultants`);
        if (res.data.success) {
          setConsultants(res.data.consultants.slice(0, 4));
        }
      } catch (error) {
        console.error("Lỗi khi tải danh sách tư vấn viên:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchConsultants();
  }, [backendUrl]);

  return (
    <div className="py-14 bg-gray-50 text-center">
      <h2 className="text-3xl font-bold mb-8">HÃY LIÊN HỆ VỚI CHÚNG TÔI</h2>

      {loading ? (
        <p className="text-gray-500">Đang tải dữ liệu...</p>
      ) : consultants.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 max-w-6xl mx-auto">
          {consultants.map((c) => (
            <div
              key={c._id}
              className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition duration-300 flex flex-col items-center"
            >
              {/* Category hiển thị TRÊN ảnh */}
              <p className="text-lg font-bold text-left w-full text-black mb-3 uppercase">
                {c.category}
              </p>

              {/* Ảnh tư vấn viên */}
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-200">
                <img
                  src={c.image || assets.default_user}
                  alt={c.name}
                  className="object-cover w-full h-full"
                />
              </div>

              {/* Thông tin tư vấn viên */}
              <p className="mt-4 font-semibold text-lg">{c.name}</p>
              <p className="text-sm text-gray-600">{c.position}</p>
              {c.phone && <p className="text-sm mt-1 font-bold">{c.phone}</p>}
              {c.email && (
                <p className="text-xs text-black font-bold">{c.email}</p>
              )}

              <p
                onClick={() =>
                  navigate("/contact-consultant", { state: { consultant: c } })
                }

                className="mt-2 text-red-500 text-sm font-medium cursor-pointer hover:underline"
              >
                Yêu cầu tư vấn
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">Chưa có tư vấn viên nào được thêm.</p>
      )}

      <button
        onClick={() => (window.location.href = "/consultants")}
        className="mt-10 bg-black text-white px-10 py-3 rounded-full hover:bg-gray-800 transition"
      >
        Xem thêm
      </button>
    </div>
  );
};

export default HomeConsultants;
