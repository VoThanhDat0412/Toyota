// eslint-disable-next-line no-unused-vars
import React, { useState } from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const tabs = [
  
  {
    id: 1,
    title: "Những gì được bảo hành",
    img: assets.bh1,
    content: (
      <div>
        <h3 className="font-bold text-lg mb-3">1. Thời hạn bảo hành</h3>
        <p className="mb-4">
          Chế độ bảo hành bắt đầu được tính ngay kể từ thời điểm xe được giao cho chủ xe đầu tiên.
          Trong vòng <strong>36 tháng hoặc 100.000 km</strong>, tùy điều kiện nào đến trước, Toyota
          đảm bảo sẽ sửa chữa hoặc thay thế bất kỳ bộ phận nào của xe Toyota mới bị hỏng hóc.
        </p>
        <ul className="list-disc pl-6 mb-4">
          <li>Bảo hành xe quy: 36 tháng hoặc 100.000 km.</li>
          <li>Bảo hành xe hybrid: 36–60 tháng hoặc 100.000–150.000 km.</li>
          <li>
            Bảo hành lốp: do nhà sản xuất lốp quy định (Bridgestone, Dunlop, Michelin...).
          </li>
        </ul>

        <h3 className="font-bold text-lg mb-3">2. Điều kiện bảo hành</h3>
        <ul className="list-disc pl-6 mb-4">
          <li>Xe hoạt động trong điều kiện bình thường.</li>
          <li>Nguyên liệu phụ tùng đúng loại, không tự chế.</li>
          <li>Lắp ráp chuẩn, không vi phạm điều kiện kỹ thuật.</li>
        </ul>

        <h3 className="font-bold text-lg mb-3">3. Phạm vi áp dụng</h3>
        <p className="mb-4">
          Chế độ bảo hành chỉ áp dụng trong phạm vi nước Cộng hòa Xã hội Chủ nghĩa Việt Nam.
        </p>

        <h3 className="font-bold text-lg mb-3">4. Bảo hành miễn phí</h3>
        <p className="mb-2">
          Mọi sửa chữa thuộc chế độ bảo hành (phụ tùng, công lao động) đều miễn phí.
        </p>

        <div className="mt-6 text-sm text-gray-600 italic">
          * Chính sách có thể thay đổi giữa các dòng xe, vui lòng tham khảo Sổ bảo hành đi kèm sản phẩm.
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Những gì không được bảo hành",
    img: assets.bh2,
    content: (
      <div>
        <h3 className="font-bold text-lg mb-3">1. Những yếu tố ngoài kiểm soát</h3>
        <ul className="list-disc pl-6 mb-4">
          <li>Thiệt hại do tai nạn, cháy nổ, ngập nước, thiên tai, hóa chất, động vật...</li>
          <li>Hư hại do môi trường khắc nghiệt như mưa axit, muối, phân chim, nhựa cây.</li>
          <li>Các vết trầy xước, bong sơn do va chạm hoặc sử dụng sai cách.</li>
        </ul>

        <h3 className="font-bold text-lg mb-3">2. Không bảo dưỡng, sai nhiên liệu</h3>
        <p className="mb-4">
          Xe không được bảo dưỡng định kỳ hoặc sử dụng nhiên liệu, dầu mỡ bôi trơn sai loại đều không được bảo hành.
        </p>

        <h3 className="font-bold text-lg mb-3">3. Tiếng động & hao mòn tự nhiên</h3>
        <p className="mb-4">
          Các tiếng động nhỏ, rung, giảm giá trị tự nhiên, hao mòn của má phanh, bố ly hợp... không thuộc diện bảo hành.
        </p>

        <h3 className="font-bold text-lg mb-3">4. Chi phí phụ</h3>
        <p>
          Thiệt hại phụ hoặc hậu quả như mất thời gian, gọi điện thoại, thiệt hại thương mại... không nằm trong chế độ bảo hành.
        </p>
      </div>
    ),
  },
  {
    id: 3,
    title: "Trách nhiệm của chủ xe",
    img: assets.bh3,
    content: (
      <div>
        <h3 className="font-bold text-lg mb-3">1. Đưa xe đến bảo hành</h3>
        <p className="mb-4">
          Chủ xe chịu trách nhiệm đưa xe đến Đại lý/Trạm ủy quyền của Toyota Việt Nam để thực hiện bảo hành.
        </p>

        <h3 className="font-bold text-lg mb-3">2. Bảo dưỡng định kỳ</h3>
        <p className="mb-4">
          Chủ xe cần thực hiện bảo dưỡng định kỳ theo hướng dẫn của Toyota để duy trì hiệu lực bảo hành.
        </p>

        <h3 className="font-bold text-lg mb-3">3. Ghi lại lịch sử bảo dưỡng</h3>
        <p className="mb-2">
          Giữ lại tất cả các hóa đơn, phiếu bảo dưỡng để chứng minh lịch sử bảo trì xe.
        </p>

        <div className="mt-6 text-sm text-gray-600 italic">
          * Chính sách bảo hành có thể thay đổi, vui lòng tham khảo tại đại lý Toyota gần nhất.
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: "Những thông tin cần thiết",
    img: assets.bh4,
    content: (
      <div>
        <p className="mb-4">
          Chính sách bảo hành trên Website này là thông tin cơ bản nhất về việc bảo hành xe Toyota nói chung.
        </p>
        <p className="mb-4">
          Chính sách có thể khác nhau giữa các dòng xe hoặc theo từng thời điểm. Quý khách vui lòng tham khảo thêm
          tại các Sổ bảo hành đi kèm xe hoặc liên hệ đại lý Toyota gần nhất để biết chi tiết.
        </p>
        <p className="mb-4">
          Mọi thông tin đều nhằm mục đích giúp khách hàng hiểu rõ quyền lợi và nghĩa vụ khi sử dụng dịch vụ của Toyota.
        </p>
      </div>
    ),
  },
];

export default function BaoHanhSection() {
  const [active, setActive] = useState(1);
  const activeTab = tabs.find((t) => t.id === active);
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/booking");
  };

  return (
    <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-900">
          CHÍNH SÁCH BẢO HÀNH
        </h2>

        {/* Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className={`cursor-pointer rounded-2xl overflow-hidden border-2 transition-all duration-500 ${
                active === tab.id
                  ? "border-red-600 shadow-lg scale-105"
                  : "border-transparent hover:scale-105"
              }`}
            >
              <img
                src={tab.img}
                alt={tab.title}
                className="w-full h-48 object-cover brightness-105"
              />
              <div
                className={`p-4 text-center font-semibold ${
                  active === tab.id ? "text-red-600" : "text-gray-700"
                }`}
              >
                {tab.title}
              </div>
            </div>
          ))}
        </div>

        {/* Nội dung */}
        <div className="bg-gray-50 p-8 rounded-2xl shadow-inner text-gray-800 leading-relaxed">
          {activeTab.content}
        </div>

        {/* Nút */}
        <div className="text-center mt-10">
          <button onClick={handleClick} className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold shadow-md transition">
            Đặt lịch hẹn dịch vụ
          </button>
        </div>
      </div>
    </section>
  );
}
