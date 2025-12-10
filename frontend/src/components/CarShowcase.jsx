import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom"; // 1. Import useNavigate
import "swiper/css";
import "swiper/css/navigation";

export default function CarShowcase() {
  const [cars, setCars] = useState([]);
  const [category, setCategory] = useState("Tất cả");
  const categories = ["Tất cả", "Sedan", "SUV", "Đa dụng", "Bán tải", "Hatchback"];
  
  const swiperMain = useRef(null);
  const navigate = useNavigate(); // 2. Khởi tạo navigate

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/cars")
      .then((res) => {
        const data = res.data.cars || [];
        setCars(data.reverse()); 
      })
      .catch(() => console.error("Không thể tải danh sách xe"));
  }, []);

  const filteredCars =
    category === "Tất cả"
      ? cars
      : cars.filter((c) => c.category?.toLowerCase() === category.toLowerCase());

  // Hàm chuyển hướng
  const handleNavigate = () => {
      navigate('/car-list');
      window.scrollTo(0, 0);
  }

  return (
    <div className="bg-white text-center">
      {/* ============ KHÁM PHÁ CÁC DÒNG XE ============ */}
      <section className="py-10 relative">
        <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-[#111]">
          KHÁM PHÁ CÁC DÒNG XE TOYOTA
        </h1>

        {/* Bộ lọc danh mục */}
        <div className="flex justify-center gap-6 sm:gap-10 mb-10 border-b border-gray-200">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`pb-2 text-base font-medium transition-all ${category === cat
                ? "border-b-2 border-red-500 text-red-600"
                : "text-gray-600 hover:text-red-600"
                }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Danh sách xe */}
        <div className="max-w-6xl mx-auto px-6 relative">
          <Swiper
            modules={[Navigation]}
            onSwiper={(swiper) => (swiperMain.current = swiper)}
            spaceBetween={25}
            slidesPerView={Math.min(filteredCars.length, 4)}
            loop={filteredCars.length >= 4}
            breakpoints={{
              320: { slidesPerView: 2 },
              640: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }}
          >
            {filteredCars.map((car) => (
              <SwiperSlide key={car._id}>
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center group cursor-pointer" // Thêm cursor-pointer
                  onClick={handleNavigate} // 3. Thêm click vào cả thẻ div bao quanh
                >
                  <div className="flex justify-center items-center h-32 sm:h-36 mb-2">
                    <img
                      src={car.image}
                      alt={car.name}
                      className="max-h-40 object-contain transition-transform group-hover:scale-105" // Sửa hover effect
                    />
                  </div>
                  <h3 className="font-medium text-gray-800 text-sm sm:text-base mt-1 group-hover:text-red-600 transition-colors">
                    {car.name}
                  </h3>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Mũi tên điều hướng (đen, không nền, nhỏ gọn) */}
          <button
            onClick={() => swiperMain.current?.slidePrev()}
            className="absolute left-0 top-1/2 -translate-y-1/2 text-black hover:scale-125 transition-all duration-200 z-10"
          >
            <ChevronLeft size={20} strokeWidth={2.2} />
          </button>

          <button
            onClick={() => swiperMain.current?.slideNext()}
            className="absolute right-0 top-1/2 -translate-y-1/2 text-black hover:scale-125 transition-all duration-200 z-10"
          >
            <ChevronRight size={20} strokeWidth={2.2} />
          </button>
        </div>

        {/* Nút xem thêm */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={handleNavigate} // Thêm click cho nút xem thêm
          className="mt-10 px-8 py-2 border border-black rounded-full text-sm font-medium hover:bg-black hover:text-white transition-all"
        >
          Khám phá thêm
        </motion.button>
      </section>
    </div>
  );
}