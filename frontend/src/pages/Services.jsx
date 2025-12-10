import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { assets } from "../assets/assets";
import HomeConsultants from "../components/HomeConsultants";

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  const query = new URLSearchParams(location.search).get("query") || "";

  const handleBooking = () => navigate("/booking");

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/service/list");
        if (res.data.success) {
          let data = res.data.services;
          if (query) {
            data = data.filter((s) =>
              s.name.toLowerCase().includes(query.toLowerCase())
            );
          }
          setServices(data);
        } else {
          setError("Không lấy được danh sách dịch vụ.");
        }
      } catch (err) {
        setError("Lỗi kết nối đến server.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, [query]);

  if (loading)
    return (
      <p className="text-center mt-10 text-gray-500 animate-pulse">
        Đang tải dịch vụ...
      </p>
    );
  if (error)
    return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="bg-white min-h-screen">
      {/* Banner */}
      <div className="relative w-full h-[300px] overflow-scroll">
        <img
          src={assets.dichvu}
          alt="Banner dịch vụ"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-black text-center">
    <h1 className="text-3xl sm:text-5xl font-bold mb-4">DỊCH VỤ</h1>
  </div>
      </div>


      {/* Intro text */}
      <div className="max-w-4xl mx-auto text-center py-10 px-6">
        <h1 className="text-4xl font-bold text-black drop-shadow-lg mb-6">
          Dịch vụ của Toyota Đông Sài Gòn
        </h1>
        <div><p className="text-gray-700 text-lg">
          Các dịch vụ của Toyota Đông Sài Gòn được thiết kế để phù hợp với nhu cầu
          của bạn, vì vậy bạn có thể yên tâm tận hưởng mọi dịch vụ của chúng tôi.
        </p></div>

      </div>

      {/* Services grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-2 md:grid-cols-5 gap-8 px-2 pb-10 fade-slow">
        {services.length === 0 ? (
          <p className="col-span-full text-center text-gray-500">
            Không tìm thấy dịch vụ nào.
          </p>
        ) : (
          services.map((service) => (
            <div
              key={service._id}
              className="group bg-white border rounded-xl shadow-sm hover:shadow-lg overflow-hidden transition-transform duration-300 hover:-translate-y-1"
            >
              <img
                src={
                  service.image ||
                  "https://via.placeholder.com/400x250?text=No+Image"
                }
                alt={service.name}
                className="w-full h-44 object-cover"
              />
              <div className="p-5 flex flex-col justify-between h-[200px]">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-1">
                    {service.name}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                    {service.description}
                  </p>
                </div>
                <button
                  onClick={() => navigate(`/service/${service._id}`)}
                  className="bg-red-600 hover:bg-red-700 text-white text-sm font-medium py-2 rounded-lg transition-colors"
                >
                  Tìm hiểu thêm
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Đăng ký dịch vụ */}
      <div className="bg-gray-50 py-12 border-t border-gray-200 text-center">
        <h3 className="text-2xl font-semibold mb-3">
          Đăng ký sử dụng dịch vụ
        </h3>
        <p className="text-gray-600 mb-6">
          Hãy liên hệ và một trong những chuyên gia Toyota Bình Dương sẽ giúp
          bạn giải quyết vấn đề ngay hôm nay.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <button
            onClick={handleBooking}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium"
          >
            Đặt lịch hẹn dịch vụ
          </button>
          <a
            href="tel:1900633697"
            className="border border-red-600 text-red-600 hover:bg-red-600 hover:text-white px-6 py-3 rounded-lg font-medium transition"
          >
            Hotline: 1900 633 697
          </a>
        </div>
      </div>
      <HomeConsultants />;
    </div>
  );
};


// 👇 CSS fade animation
const fadeStyles = `
.fade-slow {
  animation: fadeIn 0.6s ease-out;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
`;

if (typeof document !== "undefined" && !document.getElementById("fadeStyles")) {
  const styleTag = document.createElement("style");
  styleTag.id = "fadeStyles";
  styleTag.innerHTML = fadeStyles;
  document.head.appendChild(styleTag);
}

export default Services;
