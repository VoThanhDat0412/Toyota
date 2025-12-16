import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="bg-[#f7f7f7] text-gray-700 pt-12 pb-6 px-6 sm:px-12 md:px-20 font-[Quicksand]">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* --- Cột 1: SẢN PHẨM --- */}
        <div>
          <h3 className="text-lg font-semibold mb-4">SẢN PHẨM</h3>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-center gap-2 hover:text-primary cursor-pointer">
              <span>»</span> Xe Mới
            </li>
            <li className="flex items-center gap-2 hover:text-primary cursor-pointer">
              <span>»</span> Xe Đã Qua Sử Dụng
            </li>
          </ul>
          <img
            src={assets.bocongthuong}
            alt="Đã thông báo Bộ Công Thương"
            className="mt-5 w-40"
          />
        </div>

        {/* --- Cột 2: DỊCH VỤ --- */}
        <div>
          <h3 className="text-lg font-semibold mb-4">DỊCH VỤ</h3>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-center gap-2 hover:text-primary cursor-pointer">
              <span>»</span> Lịch Bảo Dưỡng
            </li>
            <li className="flex items-center gap-2 hover:text-primary cursor-pointer">
              <span>»</span> Bảo Hiểm
            </li>
            <li className="flex items-center gap-2 hover:text-primary cursor-pointer">
              <span>»</span> Thẩm Định Xe
            </li>
            <li className="flex items-center gap-2 hover:text-primary cursor-pointer">
              <span>»</span> Cứu Hộ
            </li>
          </ul>
        </div>

        {/* --- Cột 3: TIỆN ÍCH --- */}
        <div>
          <h3 className="text-lg font-semibold mb-4">TIỆN ÍCH</h3>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-center gap-2 hover:text-primary cursor-pointer">
              <span>»</span> Dự Toán Chi Phí
            </li>
            <li className="flex items-center gap-2 hover:text-primary cursor-pointer">
              <span>»</span> Đăng Ký Lái Thử
            </li>
            <li className="flex items-center gap-2 hover:text-primary cursor-pointer">
              <span>»</span> Đặt Hẹn Dịch Vụ
            </li>
          </ul>
        </div>

        {/* --- Cột 4: THÔNG TIN LIÊN HỆ --- */}
        <div>
          <h3 className="text-lg font-semibold mb-3">
            Công ty Cổ phần Toyota Đông Sài Gòn - Đại lý xe ô tô Toyota chính hãng tại TP.HCM.
          </h3>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li className="flex items-start gap-2">
              <i className="fa-solid fa-location-dot text-primary mt-1"></i>
              507 đường Võ Nguyên Giáp, P.An Khánh, TP.Hồ Chí Minh, Việt Nam.
            </li>
            <li className="flex items-center gap-2">
              <i className="fa-solid fa-envelope text-primary"></i> ĐKKD số: 0303091197
            </li>
            <li className="flex items-center gap-2">
              <i className="fa-solid fa-calendar-days text-primary"></i> Đăng ký ngày: 20/09/2023
            </li>
            <li className="flex items-center gap-2">
              <i className="fa-solid fa-building text-primary"></i> Cơ quan cấp ĐKKD: Sở kế hoạch & Đầu tư TP.HCM
            </li>
          </ul>
        </div>
      </div>

      {/* --- Dòng cuối cùng --- */}
      <div className="mt-10 border-t border-gray-300 pt-5 text-center text-sm text-gray-600">
        <p>©Copyright 2024</p>
        <p className="mt-2">
          Chính Sách Bảo Mật | Các Điều Khoản |
          <span className="text-white bg-red-500 px-2 py-1 ml-1 rounded cursor-pointer hover:bg-red-600">
            Liên Hệ
          </span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
