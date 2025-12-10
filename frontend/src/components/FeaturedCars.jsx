import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom"; // 1. Import useNavigate
import "swiper/css";
import "swiper/css/navigation";

const FeaturedCars = () => {
    const [featuredCars, setFeaturedCars] = useState([]);
    const swiperFeatured = useRef(null);
    const navigate = useNavigate(); // 2. Khởi tạo navigate

    useEffect(() => {
        const fetchCars = async () => {
            try {
                const res = await fetch("http://localhost:4000/api/cars");
                const data = await res.json();
                if (data.success) setFeaturedCars(data.cars);
            } catch (error) {
                console.error(" Lỗi khi tải xe:", error);
            }
        };
        fetchCars();
    }, []);

    // Hàm xử lý chuyển hướng
    const handleCarClick = () => {
        navigate("/car-list"); // Chuyển sang route car-list
        window.scrollTo(0, 0); // Cuộn lên đầu trang
    };

    return (
        <section className="py-20 bg-white relative overflow-hidden">
            <h2 className="text-center text-3xl sm:text-4xl font-bold text-gray-900 mb-12">
                CÁC MẪU XE ĐƯỢC QUAN TÂM NHẤT
            </h2>

            <div className="max-w-6xl mx-auto relative px-6">
                <Swiper
                    modules={[Navigation]}
                    onSwiper={(swiper) => (swiperFeatured.current = swiper)}
                    loop={featuredCars.length > 1}
                    spaceBetween={40}
                    slidesPerView={3}
                    centeredSlides={true}
                    centerInsufficientSlides={true}
                    className="select-none"
                    breakpoints={{
                        0: { slidesPerView: 1 },
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                >
                    {featuredCars.map((car) => (
                        <SwiperSlide key={car._id}>
                            {({ isActive }) => (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: isActive ? 1.05 : 0.85 }}
                                    transition={{ duration: 0.4 }}
                                    className="flex flex-col items-center text-center relative"
                                >
                                    {/* Ảnh xe */}
                                    <div
                                        className={`relative flex justify-center items-center transition-all duration-300 ${isActive ? "opacity-100" : "opacity-60"
                                            }`}
                                    >
                                        <img
                                            src={car.image || "/no-image.png"}
                                            alt={car.name}
                                            onClick={handleCarClick} // 3. Thêm sự kiện click
                                            className={`h-36 sm:h-60 object-contain transition-all duration-300 cursor-pointer ${isActive ? "scale-105" : "scale-90"
                                                }`} // Thêm cursor-pointer
                                        />

                                        {/* Thông tin nổi khi hover (chỉ hiện khi active) */}
                                        {isActive && (
                                            <div
                                                className="absolute -bottom-6 sm:-bottom-10 right-[-80px] sm:right-[-120px] 
                               bg-white shadow-xl rounded-xl p-2 sm:p-3 w-36 sm:w-48 text-left 
                               border border-gray-200 scale-90 sm:scale-95 
                               transition-all duration-300 hover:scale-100 z-20"
                                            >
                                                <p className="text-[10px] sm:text-xs text-gray-500">Giá tham khảo</p>
                                                <p className="font-bold text-red-600 text-[12px] sm:text-sm">
                                                    {car.price
                                                        ? car.price.toLocaleString("vi-VN") + " VND"
                                                        : "Liên hệ"}
                                                </p>
                                                <div className="mt-1 flex flex-col gap-0.5 text-[10px] sm:text-xs">
                                                    <button onClick={handleCarClick} className="hover:underline text-gray-700 text-left">
                                                        So sánh xe
                                                    </button>
                                                    <button onClick={handleCarClick} className="hover:underline text-gray-700 text-left">
                                                        Dự toán chi phí
                                                    </button>
                                                    <button onClick={handleCarClick} className="hover:underline text-gray-700 text-left">
                                                        Đăng ký lái thử
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Tên xe */}
                                    <h3
                                        onClick={handleCarClick} // Thêm click vào tên xe luôn cho tiện
                                        className={`mt-4 font-semibold text-lg sm:text-xl transition-all cursor-pointer ${isActive ? "text-gray-900" : "text-gray-400"
                                            }`}
                                    >
                                        {car.name}
                                    </h3>
                                </motion.div>
                            )}
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Mũi tên điều hướng */}
                <button
                    onClick={() => swiperFeatured.current?.slidePrev()}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-800 hover:scale-125 transition-transform duration-200 z-10"
                >
                    <ChevronLeft size={30} strokeWidth={2} />
                </button>
                <button
                    onClick={() => swiperFeatured.current?.slideNext()}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-800 hover:scale-125 transition-transform duration-200 z-10"
                >
                    <ChevronRight size={30} strokeWidth={2} />
                </button>
            </div>
        </section>
    );
};

export default FeaturedCars;