
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { assets } from "../assets/assets";

export default function AboutPage() {
  return (
    <div className="bg-white text-gray-800">
      <section className="relative overflow-hidden">
        <img
          src={assets.gioithieu || "/placeholder-about.jpg"}
          alt="Toyota Đông Sài Gòn"
          className="w-full h-40 sm:h-96 object-cover brightness-110 contrast-110"
        />

        {/* Text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-6">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-black drop-shadow-md">
              GIỚI THIỆU CÔNG TY
            </h1>

            <p className="mt-4 text-sm sm:text-base text-gray-900 font-bold max-w-2xl mx-auto drop-shadow">
              Toyota Đông Sài Gòn — Gần 30 Năm Đồng Hành Cùng Khách Hàng Việt.
              Chúng tôi cam kết mang đến dịch vụ và sản phẩm chất lượng, tận tâm và
              chuyên nghiệp.
            </p>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 1. Về chúng tôi */}
        <section className="py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">Về Chúng Tôi</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Công ty Cổ phần Toyota Đông Sài Gòn (TESG) tự hào là một trong những
                đại lý Toyota hàng đầu tại Việt Nam với gần 30 năm kinh nghiệm.
                Chúng tôi luôn nâng cao chất lượng dịch vụ, lấy sự hài lòng của
                khách hàng làm trọng tâm trong mọi hoạt động.
              </p>

              <ul className="space-y-2 text-gray-700">
                <li>
                  • Cung cấp xe Toyota chính hãng, bảo hành và dịch vụ hậu mãi
                  chuyên nghiệp.
                </li>
                <li>
                  • Đội ngũ kỹ thuật viên tay nghề cao, cơ sở vật chất & xưởng dịch
                  vụ hiện đại.
                </li>
                <li>
                  • Dịch vụ khách hàng 24/7, kho phụ tùng chính hãng, quy trình chuẩn
                  Toyota.
                </li>
              </ul>
            </div>

            <aside className="bg-gray-50 p-5 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold mb-3">Thông tin nhanh</h3>
              <p className="text-sm text-gray-600 mb-2">
                <strong>Hotline:</strong> 0903 999 666
              </p>
              <p className="text-sm text-gray-600 mb-2">
                <strong>Website:</strong> www.toyotasaigon.com
              </p>
              <p className="text-sm text-gray-600">
                <strong>Địa chỉ:</strong> 507 Xa Lộ Hà Nội, TP. Thủ Đức, TP.HCM
              </p>
            </aside>
          </div>
        </section>

        {/* 2. Hệ thống chi nhánh */}
        <section className="py-8 border-t">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
            HỆ THỐNG TOYOTA ĐÔNG SÀI GÒN
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Trụ sở chính",
                address: "507 Xa Lộ Hà Nội, Phường An Khánh, TP. Thủ Đức",
                hotline: "0901860507",
              },
              {
                title: "Chi nhánh Gò Vấp",
                address: "18 Phan Văn Trị, Phường 10, Quận Gò Vấp",
                hotline: "0901860508",
              },
              {
                title: "Chi nhánh Bình Thạnh / Nguyễn Văn Lượng",
                address: "63A Nguyễn Văn Lượng, Gò Vấp",
                hotline: "0901860506",
              },
              {
                title: "Chi nhánh Thủ Đức (Trưng bày)",
                address: "656 Quốc Lộ 13, Phường Hiệp Bình Phước, TP. Thủ Đức",
                hotline: "0901860512",
              },
            ].map((c, idx) => (
              <div
                key={idx}
                className="p-4 bg-white rounded-lg border shadow-sm flex gap-4 items-start"
              >

                <div>
                  <h3 className="font-semibold">{c.title}</h3>
                  <p className="text-sm text-gray-600">{c.address}</p>
                  <p className="text-sm text-red-600 font-medium mt-2">Hotline: {c.hotline}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Tầm nhìn & Sứ mệnh */}
        <section className="py-12 border-t">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Tầm nhìn &amp; Sứ mệnh</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-red-50 rounded-lg">
              <h4 className="font-semibold mb-2">Tầm nhìn</h4>
              <p className="text-sm text-gray-700">
                Trở thành đại lý Toyota hàng đầu tại Việt Nam, dẫn đầu về chất
                lượng sản phẩm và dịch vụ.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg">
              <h4 className="font-semibold mb-2">Sứ mệnh</h4>
              <ul className="text-sm text-gray-700 list-disc list-inside space-y-2">
                <li>Cung cấp sản phẩm & dịch vụ đạt chuẩn toàn cầu.</li>
                <li>Đặt khách hàng làm trung tâm, phục vụ tận tâm.</li>
                <li>Phát triển đội ngũ và đóng góp cộng đồng.</li>
              </ul>
            </div>
            <div className="p-6 bg-white rounded-lg border">
              <h4 className="font-semibold mb-2">Giá trị cốt lõi</h4>
              <p className="text-sm text-gray-700">Chữ Tín • Chất Lượng • Khách Hàng • Tận Tâm • Bền Vững</p>
            </div>
          </div>
        </section>

        {/* 4. Cơ sở vật chất */}
        <section className="py-12 border-t">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">Cơ sở vật chất & Dịch vụ</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-lg overflow-hidden border">
              <img src={assets.showroom || "/placeholder-showroom.jpg"} alt="Showroom" className="w-full h-44 object-cover" />
              <div className="p-4">
                <h4 className="font-semibold mb-2">Showroom trưng bày</h4>
                <p className="text-sm text-gray-600">Không gian hiện đại, trưng bày đầy đủ mẫu xe Toyota mới nhất.</p>
              </div>
            </div>

            <div className="rounded-lg overflow-hidden border">
              <img src={assets.dichvugioithieu || "/placeholder-workshop.jpg"} alt="Xưởng" className="w-full h-44 object-cover" />
              <div className="p-4">
                <h4 className="font-semibold mb-2">Xưởng dịch vụ</h4>
                <p className="text-sm text-gray-600">Máy móc chuẩn quốc tế, đội ngũ kỹ thuật viên chuyên sâu, quy trình chuẩn Toyota.</p>
              </div>
            </div>

            <div className="rounded-lg overflow-hidden border">
              <img src={assets.phutung || "/placeholder-parts.jpg"} alt="Phụ tùng" className="w-full h-44 object-cover" />
              <div className="p-4">
                <h4 className="font-semibold mb-2">Kho phụ tùng chính hãng</h4>
                <p className="text-sm text-gray-600">Cung cấp phụ tùng chính hãng, nguồn hàng ổn định, giao nhanh.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Giải thưởng */}
        <section className="py-12 border-t">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">Giải thưởng & Thành tích</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[
              "2002: Giải Đồng",
              "2003: Giải Vàng",
              "2004: Giải Bạc",
              "2007: Đại lý xuất sắc (nhóm A)",
              "2010: Giải Đồng",
              "2018: Giải Vàng",
              "2022: Đại lý xuất sắc (nhóm A)",
              "2023: Đại lý xuất sắc (nhóm A)",
              "2024: Đại lý xuất sắc (nhóm A)",
            ].map((a, i) => (
              <div key={i} className="p-4 bg-white border rounded shadow-sm text-sm">
                {a}
              </div>
            ))}
          </div>
        </section>

        {/* 6. Đối tác tiêu biểu */}
        <section className="py-12 border-t">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">Đối tác & Khách hàng tiêu biểu</h2>
          <p className="text-gray-600 mb-6">Các đối tác, doanh nghiệp và cơ quan đã tin tưởng hợp tác cùng TESG.</p>
          <div className="flex flex-wrap gap-4">
            {[
              "Vinasun",
              "Ngân hàng A",
              "Bộ Chỉ Huy Biên Phòng Tây Ninh",
              "Sở Tài Chính",
              "Nhiều doanh nghiệp vận tải lớn",
            ].map((p, i) => (
              <div key={i} className="px-4 py-3 bg-gray-50 border rounded text-sm">
                {p}
              </div>
            ))}
          </div>
        </section>

        {/* 7. Liên hệ */}
        <section className="py-12 border-t mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">HÃY LIÊN HỆ VỚI CHÚNG TÔI</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-lg border shadow-sm">
              <h4 className="font-semibold mb-2">Trụ sở chính</h4>
              <p className="text-sm text-gray-600">507 Xa Lộ Hà Nội, Phường An Khánh, TP. Thủ Đức</p>
              <p className="text-sm text-red-600 font-medium mt-3">Hotline: 0903 999 666</p>
            </div>

            <div className="p-6 bg-white rounded-lg border shadow-sm">
              <h4 className="font-semibold mb-2">Giờ làm việc</h4>
              <p className="text-sm text-gray-600">Thứ Hai - Thứ Bảy: 08:00 - 18:00</p>
              <p className="text-sm text-gray-600">Chủ Nhật: 08:00 - 12:00</p>
            </div>

            <div className="p-6 bg-white rounded-lg border shadow-sm">
              <h4 className="font-semibold mb-2">Kênh liên hệ</h4>
              <p className="text-sm text-gray-600">Email: info@toyotasaigon.com</p>
              <p className="text-sm text-gray-600">Fanpage: facebook.com/ToyotaDSG</p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <a
              href="/contact"
              className="inline-block bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-md transition"
            >
              Liên hệ ngay
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
