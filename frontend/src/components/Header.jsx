import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { assets } from "../assets/assets";

const HeaderSlider = () => {
    const navigate = useNavigate();

    const slides = [
        { id: 1, src: assets.anh_1, link: "/detail/1" },
        { id: 2, src: assets.anh_2, link: "/detail/2" },
        { id: 3, src: assets.anh_3, link: "/detail/3" },
        { id: 4, src: assets.anh_4, link: "/detail/4" },
        { id: 5, src: assets.anh_5, link: "/detail/5" },
        { id: 6, src: assets.anh_6, link: "/detail/6" },
        { id: 7, src: assets.anh_7, link: "/detail/7" },
        { id: 8, src: assets.anh_8, link: "/detail/8" },
    ];

    const [current, setCurrent] = useState(0);
    const [startX, setStartX] = useState(null);

    // Auto slide
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 8000);
        return () => clearInterval(timer);
    }, [slides.length]);

    const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
    const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
    const handleExplore = () => navigate(slides[current].link);

    // 👇 Thêm xử lý kéo
    const handleMouseDown = (e) => setStartX(e.clientX);
    const handleMouseUp = (e) => {
        if (startX === null) return;
        const diff = e.clientX - startX;
        if (diff > 50) prevSlide(); // kéo qua phải
        else if (diff < -50) nextSlide(); // kéo qua trái
        setStartX(null);
    };

    return (
        <div
            className="relative w-full h-screen overflow-hidden"
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
        >
            {/* Ảnh nền */}
            <div
                className="w-full h-full bg-cover bg-center transition-all duration-1000 ease-in-out"
                style={{ backgroundImage: `url(${slides[current].src})` }}
            />

            {/* Lớp phủ sáng hơn */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/1 to-black/10"></div>

            
            {/* Nút điều hướng */}
            <button
                onClick={prevSlide}
                className="absolute left-5 top-1/2 -translate-y-1/2 z-20 bg-black/30 hover:bg-black/60 text-white p-3 rounded-full transition"
            >
                <ChevronLeft size={22} />
            </button>

            <button
                onClick={nextSlide}
                className="absolute right-5 top-1/2 -translate-y-1/2 z-20 bg-black/30 hover:bg-black/60 text-white p-3 rounded-full transition"
            >
                <ChevronRight size={22} />
            </button>


            {/* Nút khám phá */}
            <div className="absolute inset-0 flex flex-col justify-center items-start px-16 text-white">
                <button
                    onClick={handleExplore}
                    className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-md text-lg font-semibold transition-all duration-200"
                >
                    KHÁM PHÁ NGAY
                </button>
            </div>

            {/* Chấm trượt */}
           
        </div>
    );
};

export default HeaderSlider;
