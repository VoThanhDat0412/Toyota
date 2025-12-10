import { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { assets } from '../assets/assets.js';

export default function CarList() {
  const [cars, setCars] = useState([]);
  const [category, setCategory] = useState("Tất cả");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const backendUrl = "http://localhost:4000";
  const categories = ["Tất cả", "SEDAN", "SUV", "ĐA DỤNG", "BÁN TẢI", "HATCHBACK"];

  const fetchCars = async () => {
    setIsLoading(true);
    try {
      let url = `${backendUrl}/api/cars`;
      if (category !== "Tất cả") {
        url = `${backendUrl}/api/cars/category/${category}`;
      }
      const res = await axios.get(url);
      setCars(res.data.cars || []);
    } catch (err) {
      console.error("Không thể tải dữ liệu xe:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  const handleConsult = () => {
    navigate("/contact-consultant");
    window.scrollTo(0, 0);
  };

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white min-h-screen">
      {/* Hero Banner with Overlay */}
      <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent z-10" />
        <img
          src={assets.bannerdesktopcarlist}
          alt="Toyota Banner"
          className="absolute inset-0 w-full h-full object-cover object-center scale-105 animate-subtle-zoom"
        />
        <div className="absolute inset-0 z-20 flex flex-col justify-center items-start max-w-7xl mx-auto px-6 md:px-12">
          <motion.h1 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-2xl"
          >
            KHÁM PHÁ<br />DÒNG XE TOYOTA
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-white/90 max-w-xl drop-shadow-lg"
          >
            Trải nghiệm công nghệ tiên tiến và thiết kế đẳng cấp
          </motion.p>
        </div>
      </div>

      {/* Category Filter Section */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
            {categories.map((cat, idx) => (
              <motion.button
                key={cat}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => setCategory(cat)}
                className={`
                  px-6 py-3 rounded-full font-semibold whitespace-nowrap transition-all duration-300
                  ${category === cat
                    ? "bg-red-600 text-white shadow-lg shadow-red-600/30 scale-105"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105"
                  }
                `}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="max-w-7xl mx-auto px-4 mt-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center justify-between mb-6"
        >
          <h2 className="text-2xl font-bold text-gray-800">
            {category === "Tất cả" ? "Tất cả các dòng xe" : `Dòng xe ${category}`}
          </h2>
          <span className="text-gray-600 font-medium">
            {cars.length} mẫu xe
          </span>
        </motion.div>
      </div>

      {/* Car Grid */}
      <div className="max-w-7xl mx-auto px-4 pb-20">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg p-6 animate-pulse">
                <div className="w-full h-48 bg-gray-200 rounded-lg mb-4" />
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-3" />
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-4" />
                <div className="space-y-2">
                  <div className="h-3 bg-gray-200 rounded" />
                  <div className="h-3 bg-gray-200 rounded" />
                  <div className="h-3 bg-gray-200 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : cars.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">🚗</div>
            <p className="text-xl text-gray-500 font-medium">
              Không tìm thấy mẫu xe nào trong danh mục này
            </p>
          </motion.div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={category}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {cars.map((car, idx) => (
                <motion.div
                  key={car._id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
                >
                  {/* Image Container */}
                  <div className="relative w-full h-56 bg-gradient-to-br from-gray-50 to-gray-100 flex justify-center items-center overflow-hidden">
                    <motion.img
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                      src={car.image}
                      alt={car.name}
                      className="max-h-52 object-contain p-4"
                    />
                    <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                      {car.bodyStyle}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Name */}
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-red-600 transition-colors">
                      {car.name}
                    </h3>

                    {/* Price */}
                    <div className="mb-4">
                      <span className="text-xs text-gray-500 uppercase tracking-wide">
                        Giá Tham Khảo
                      </span>
                      <p className="text-2xl font-bold text-red-600 mt-1">
                        {car.price?.toLocaleString("vi-VN")} ₫
                      </p>
                    </div>

                    {/* Specs */}
                    <div className="bg-gray-50 rounded-xl p-4 mb-5 space-y-2">
                      <div className="flex items-center text-sm text-gray-700">
                        <span className="w-2 h-2 bg-red-600 rounded-full mr-2" />
                        <span className="font-medium">Số chỗ:</span>
                        <span className="ml-auto">{car.seats} chỗ</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-700">
                        <span className="w-2 h-2 bg-red-600 rounded-full mr-2" />
                        <span className="font-medium">Hộp số:</span>
                        <span className="ml-auto">{car.transmission}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-700">
                        <span className="w-2 h-2 bg-red-600 rounded-full mr-2" />
                        <span className="font-medium">Nhiên liệu:</span>
                        <span className="ml-auto">{car.fuel}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-700">
                        <span className="w-2 h-2 bg-red-600 rounded-full mr-2" />
                        <span className="font-medium">Xuất xứ:</span>
                        <span className="ml-auto">{car.origin}</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <button
                        onClick={() => navigate(`/car/${car._id}`)}
                        className="flex-1 px-4 py-3 bg-white border-2 border-gray-900 text-gray-900 rounded-xl hover:bg-gray-900 hover:text-white transition-all duration-300 font-semibold text-sm"
                      >
                        Chi tiết
                      </button>
                      <button
                        onClick={handleConsult}
                        className="flex-1 px-4 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl hover:from-red-700 hover:to-red-800 transition-all duration-300 font-semibold text-sm shadow-lg shadow-red-600/30"
                      >
                        Tư vấn
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}