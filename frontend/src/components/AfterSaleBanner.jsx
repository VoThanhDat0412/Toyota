import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const AfterSaleBanner = () => {
  const navigate = useNavigate();

  const handleLearnMore = () => {
    navigate("/services");
    scrollTo(0, 0);
  };

  return (
    <div className="relative w-full h-[280px] sm:h-[320px] md:h-[400px] lg:h-[420px] rounded-lg overflow-hidden my-8 shadow-md">
      {/* Ảnh nền */}
      <img
        src={assets.serviceGarage}
        alt="Dịch vụ sau bán hàng"
        className="w-full h-full object-cover"
      />

      {/* Lớp phủ đỏ mờ nhẹ */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#c62828d9] via-[#c6282888] to-transparent flex items-center">
        <div className="px-5 sm:px-8 md:px-10 lg:px-16 text-white max-w-md">
          {/* Thanh trắng và tiêu đề */}
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1.5 h-6 sm:h-8 bg-white rounded-sm"></div>
            <h2 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold italic leading-snug">
              DỊCH VỤ SAU BÁN HÀNG
            </h2>
          </div>

          {/* Mô tả */}
          <p className="text-xs sm:text-sm md:text-base text-gray-100/90 leading-relaxed">
            Toyota cung cấp các chính sách bảo hành, bảo dưỡng định kỳ, hướng dẫn sử dụng xe, dịch vụ hậu mãi
             tận tâm và thông tin triệu hồi nhằm mang đến sự an tâm tối đa cho khách hàng.
          </p>

          {/* Nút */}
          <button
            onClick={handleLearnMore}
            className="mt-4 inline-flex items-center gap-2 border border-white text-white text-xs sm:text-sm px-4 sm:px-6 py-1.5 sm:py-2 rounded-md hover:bg-white hover:text-[#b71c1c] transition-all duration-300"
          >
            TÌM HIỂU NGAY →
          </button>
        </div>
      </div>
    </div>
  );
};

export default AfterSaleBanner;
