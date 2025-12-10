import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const Banner = () => {
  const navigate = useNavigate();

  const handleBookingClick = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Bạn chưa đăng nhập! Vui lòng đăng nhập trước.");
      navigate("/login");
      scrollTo(0, 0);
    } else {
      navigate("/booking");
      scrollTo(0, 0);
    }
  };

  return (
    <div className="relative flex flex-col md:flex-row w-full h-[500px] my-20 overflow-hidden rounded-2xl shadow-xl">

      {/* -------- Left Side (Ảnh dịch vụ) -------- */}
      <div className="w-full md:w-1/2 h-[250px] md:h-full">
        <img
          src={assets.ruaxe}
          alt="Dịch vụ "
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* -------- Right Side (Text + nền đỏ) -------- */}
      <div className="relative w-full md:w-1/2 bg-gradient-to-l from-red-400 via-red-500 to-red-500 
                      flex flex-col justify-center items-start p-8 md:p-14 text-white">
        <div className="z-10 max-w-md">
          {/* Tiêu đề */}
          <h2 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-lg">
            Dịch vụ
          </h2>

          {/* Mô tả */}
          <p className="text-base md:text-lg mb-6 leading-relaxed text-gray-100">
            Chúng tôi mang đến cho bạn trải nghiệm chăm sóc xe toàn diện — 
            nhanh chóng, tỉ mỉ và tận tâm.
          </p>

          {/* Nút hành động */}
          <button
            onClick={handleBookingClick}
            className="bg-white text-red-600 font-medium px-8 py-3 rounded-full
                       hover:bg-transparent hover:border hover:border-white hover:text-white 
                       transition-all duration-300 shadow-md"
          >
            Đặt lịch ngay
          </button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
