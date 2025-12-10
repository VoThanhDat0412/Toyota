// eslint-disable-next-line no-unused-vars
import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

export default function ServiceSection() {
  const navigate = useNavigate();

  const services = [
    {
      title: "DỊCH VỤ",
      desc: "Đội ngũ Toyota Đông Sài Gòn cung cấp dịch vụ tốt nhất dành cho khách hàng",
      img: assets.dichvucong,
      onClick: () => navigate("/services"),
    },
    {
      title: "PHỤ KIỆN & PHỤ TÙNG",
      desc: "Cung cấp các sản phẩm chính hãng đến cho khách hàng",
      img: assets.phukien,
      onClick: () => navigate("/accessories"),
    },
    {
      title: "CHĂM SÓC KHÁCH HÀNG",
      desc: "Tự hào là doanh nghiệp đứng vị trí dẫn đầu về tư vấn sau bán hàng",
      img: assets.cskh,
      onClick: () => navigate("/customer-care"),
    },
  ];

  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-3">
        <h2 className="text-3xl font-bold text-center mb-14 text-gray-900">
          DỊCH VỤ
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {services.map((s, i) => (
            <div
              key={i}
              onClick={s.onClick}
              className="relative rounded-2xl overflow-hidden group shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer"
            >
              <img
                src={s.img}
                alt={s.title}
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700 brightness-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/25 to-transparent"></div>

              <div className="absolute bottom-0 p-6 text-white drop-shadow-md">
                <h3 className="text-2xl font-extrabold mb-2 tracking-wide">
                  {s.title}
                </h3>
                <p className="text-base font-medium opacity-95 leading-snug">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
