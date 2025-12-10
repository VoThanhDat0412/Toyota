import { useState } from "react";
import { assets } from "../assets/assets";

export default function TechnologyPage() {
    const [tab, setTab] = useState("hybrid");

    return (
        <div className="bg-white pb-20">
            {/* ----------- THANH TAB ----------- */}
            <div className="w-full bg-black text-white flex justify-center gap-10 py-4 text-lg font-semibold">
                <button
                    onClick={() => setTab("hybrid")}
                    className={`pb-1 ${tab === "hybrid" ? "border-b-2 border-red-500" : ""}`}
                >
                    HYBRID
                </button>

                <button
                    onClick={() => setTab("tss")}
                    className={`pb-1 ${tab === "tss" ? "border-b-2 border-red-500" : ""}`}
                >
                    TSS
                </button>

                <button
                    onClick={() => setTab("tnga")}
                    className={`pb-1 ${tab === "tnga" ? "border-b-2 border-red-500" : ""}`}
                >
                    TNGA
                </button>
            </div>

            {/* ----------- HYBRID CONTENT ----------- */}
            {tab === "hybrid" && (
                <div className="max-w-5xl mx-auto px-4 mt-10 space-y-10">
                   <img src={assets.bannertech} className="w-full rounded" />

                    {/* VỀ HYBRID */}
                    <h1 className="text-3xl font-bold mt-6">VỀ HYBRID</h1>
                    <p className="text-gray-700">
                        Toyota là công ty tiên phong giới thiệu công nghệ Hybrid trên thế giới.
                    </p>

                    {/* GIỚI THIỆU VỀ CÔNG NGHỆ HYBRID */}
                    <h2 className="text-2xl font-semibold mt-4">
                        GIỚI THIỆU VỀ CÔNG NGHỆ TOYOTA HYBRID
                    </h2>
                    <p className="text-gray-700">
                        Xe Hybrid hay còn gọi là xe lai, kết hợp sử dụng 2 bộ truyền động: một động cơ chạy xăng và một mô-tơ chạy điện.
                        Đây là điểm quan trọng giúp xe tiết kiệm nhiên liệu vượt trội, thân thiện với môi trường, vận hành mạnh mẽ và êm ái.
                    </p>
                    <p className="text-gray-700">
                        Công nghệ pin Hybrid đóng vai trò quan trọng, cho phép truyền và nhận điện liên tục, bền bỉ, an toàn và không cần sạc ngoài.
                    </p>

                    <img
                        src={assets.hybrid1}
                        className="w-full rounded"
                        alt="Hybrid System"
                    />

                    {/* HỆ THỐNG HYBRID CÓ GÌ ĐẶC BIỆT */}
                    <h2 className="text-2xl font-semibold mt-6">
                        HỆ THỐNG TOYOTA HYBRID CÓ ĐIỂM GÌ KHÁC BIỆT?
                    </h2>
                    <p className="text-gray-700">
                        Hệ thống Toyota Hybrid (THS) là dạng Hybrid nối tiếp – song song, kết hợp đồng thời sức mạnh
                        của động cơ xăng và mô-tơ điện theo cách tối ưu nhất. Xe tự động lựa chọn chế độ vận hành phù hợp tùy tốc độ
                        và điều kiện lái, mang đến cảm giác lái mượt mà, tự nhiên.
                    </p>
                    <p className="text-gray-700">
                        Ngoài ra, hệ thống còn có khả năng thu hồi động năng khi phanh để sạc lại pin,
                        giúp tiết kiệm nhiên liệu vượt trội.
                    </p>

                    {/* Hoạt động hệ thống */}
                    <h3 className="text-xl font-semibold mt-4">Khi xe di chuyển</h3>
                    <p className="text-gray-700">
                        Động cơ xăng là nguồn năng lượng chính, mô-tơ điện hỗ trợ khi cần thiết để giảm tải cho động cơ.
                    </p>

                    <h3 className="text-xl font-semibold mt-4">Khi tăng tốc</h3>
                    <p className="text-gray-700">
                        Động cơ xăng và động cơ điện phối hợp, tạo mô-men xoắn lớn ngay lập tức cho khả năng tăng tốc mạnh mẽ.
                    </p>

                    <h3 className="text-xl font-semibold mt-4">Khi giảm tốc và phanh</h3>
                    <p className="text-gray-700">
                        Mô-tơ điện hoạt động như máy phát, chuyển động năng thành điện năng để nạp lại vào pin.
                    </p>

                    <h3 className="text-xl font-semibold mt-4">Khi dừng đèn đỏ</h3>
                    <p className="text-gray-700">
                        Cả động cơ xăng và mô-tơ điện đều tắt, giúp không tiêu hao nhiên liệu và giảm khí thải.
                    </p>

                    {/* LỢI ÍCH */}
                    <h2 className="text-2xl font-semibold mt-6">
                        LỢI ÍCH CỦA CÔNG NGHỆ HYBRID
                    </h2>
                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                        <li>Giảm lượng khí thải – thân thiện môi trường</li>
                        <li>Tiết kiệm nhiên liệu vượt trội</li>
                        <li>Tăng tốc mạnh mẽ nhờ mô-men xoắn tức thời</li>
                        <li>Vận hành êm ái, yên tĩnh gần như không tiếng động</li>
                    </ul>

                    {/* LỢI ÍCH VỚI MÔI TRƯỜNG */}
                    <h2 className="text-2xl font-semibold mt-6">TÁC ĐỘNG MÔI TRƯỜNG TÍCH CỰC</h2>
                    <p className="text-gray-700">
                        Xe Hybrid có thể tiết kiệm nhiên liệu gấp 1.5 – 2 lần xe xăng truyền thống.
                        Riêng năm 2020, Toyota góp phần giảm lượng khí CO₂ tương đương việc trồng hơn 139 triệu tấn rừng.
                    </p>
                    <p className="text-gray-700">
                        Hybrid đặc biệt phù hợp với giao thông đô thị Việt Nam – nơi thường xuyên xảy ra dừng/đi.
                    </p>

                    {/* LỊCH SỬ HYBRID */}
                    <h2 className="text-2xl font-semibold mt-6">LỊCH SỬ PHÁT TRIỂN CÔNG NGHỆ HYBRID</h2>

                    <ul className="list-disc pl-6 text-gray-700 space-y-1">
                        <li><strong>1968:</strong> Toyota bắt đầu nghiên cứu Hybrid</li>
                        <li><strong>1970s:</strong> Phát triển pin Nickel đầu tiên</li>
                        <li><strong>1980s:</strong> Phát triển pin Nickel thế hệ mới</li>
                        <li><strong>1997:</strong> Ra mắt Toyota Prius – xe Hybrid đầu tiên trên thế giới</li>
                        <li><strong>2017:</strong> Đạt mốc 10 triệu xe Hybrid bán ra</li>
                        <li><strong>2021:</strong> Doanh số vượt 16 triệu xe</li>
                    </ul>

                    <img src={assets.hybrid4} alt="Hybrid History" className="w-full rounded" />
                </div>
            )}


            {/* ----------- TSS CONTENT ----------- */}
            {tab === "tss" && (
                <div className="max-w-5xl mx-auto px-4 mt-10 space-y-10">

                    {/* Banner */}
                    <img
                        src="/images/tss_banner.jpg"
                        alt="TSS Banner"
                        className="w-full rounded"
                    />

                    {/* Về TSS */}
                    <h1 className="text-3xl font-bold">VỀ TSS</h1>
                    <p className="text-gray-700">
                        Hệ thống an toàn Toyota (Toyota Safety Sense – TSS) là gói an toàn chủ động tiên
                        tiến nhất của Toyota. TSS được thiết kế nhằm hỗ trợ bảo vệ người lái, hành khách,
                        người đi bộ và tất cả người tham gia giao thông khác. Toyota luôn đặt an toàn lên
                        hàng đầu và không ngừng nâng cấp công nghệ nhằm giảm thiểu tai nạn và bảo vệ con người.
                    </p>

                    {/* Ảnh Next Generation Safety */}
                    <img
                        src="/images/tss_nextgen.jpg"
                        alt="Next Generation Safety"
                        className="w-full rounded"
                    />

                    {/* 3 loại tai nạn phổ biến */}
                    <h2 className="text-2xl font-semibold">TẬP TRUNG VÀO 3 LOẠI TAI NẠN PHỔ BIẾN NHẤT</h2>

                    <div className="space-y-4 text-gray-700">
                        <p><strong>• Va chạm trước:</strong> Xe có khả năng tự cảnh báo và hỗ trợ phanh để giảm thiểu hoặc tránh va chạm.</p>
                        <p><strong>• Chệch làn đường:</strong> Hệ thống giúp phát hiện xe đi lệch làn và cảnh báo kịp thời.</p>
                        <p><strong>• Tai nạn ban đêm:</strong> Công nghệ tự động điều chỉnh đèn pha giúp tăng tầm nhìn và hạn chế nguy hiểm khi thiếu sáng.</p>
                    </div>

                    <img src="/images/tss_3types.png" alt="" className="w-full rounded" />

                    {/* 7 tính năng TSS */}
                    <h2 className="text-2xl font-semibold mt-6">
                        7 TÍNH NĂNG AN TOÀN CHỦ ĐỘNG & HỖ TRỢ NGƯỜI LÁI
                    </h2>

                    {/* 1. AHB */}
                    <div className="space-y-2">
                        <h3 className="text-xl font-semibold">1. HỆ THỐNG ĐÈN PHA TỰ ĐỘNG THÍCH ỨNG (AHB)</h3>
                        <img src="/images/tss_ahb.jpg" alt="" className="w-full rounded" />
                        <p className="text-gray-700">
                            Hệ thống AHB tự động bật/tắt và điều chỉnh cường độ ánh sáng giúp tối ưu khả năng quan sát ban đêm,
                            hạn chế gây chói mắt xe đối diện và giúp tài xế lái xe an toàn hơn trong môi trường thiếu sáng.
                        </p>
                    </div>

                    {/* 2. LTA */}
                    <div className="space-y-2">
                        <h3 className="text-xl font-semibold">2. HỆ THỐNG HỖ TRỢ GIỮ LÀN ĐƯỜNG (LTA)</h3>
                        <img src="/images/tss_lta.jpg" alt="" className="w-full rounded" />
                        <p className="text-gray-700">
                            LTA giúp xe duy trì đúng làn bằng cách cảnh báo và tác động nhẹ lên vô-lăng khi xe lệch khỏi làn đường
                            mà không bật tín hiệu. Hệ thống hoạt động liên tục ở đường cao tốc và đường thẳng.
                        </p>
                    </div>

                    {/* 3. LDA */}
                    <div className="space-y-2">
                        <h3 className="text-xl font-semibold">3. HỆ THỐNG CẢNH BÁO CHỆCH LÀN ĐƯỜNG (LDA)</h3>
                        <img src="/images/tss_lda.jpg" alt="" className="w-full rounded" />
                        <p className="text-gray-700">
                            LDA sử dụng camera để nhận diện vạch kẻ đường, phát hiện xe có dấu hiệu lệch làn và phát cảnh báo bằng hình ảnh
                            hoặc âm thanh, giúp tài xế tập trung và lái xe an toàn hơn.
                        </p>
                    </div>

                    {/* 4. PCS */}
                    <div className="space-y-2">
                        <h3 className="text-xl font-semibold">4. HỆ THỐNG CẢNH BÁO TIỀN VA CHẠM (PCS)</h3>
                        <img src="/images/tss_pcs.jpg" alt="" className="w-full rounded" />
                        <p className="text-gray-700">
                            PCS sử dụng radar và camera để phát hiện nguy cơ va chạm phía trước. Hệ thống sẽ cảnh báo,
                            và nếu tài xế phản ứng chậm, xe sẽ tự động hỗ trợ phanh để giảm thiểu thiệt hại hoặc tránh va chạm.
                        </p>
                    </div>

                    {/* 5. DRCC */}
                    <div className="space-y-2">
                        <h3 className="text-xl font-semibold">5. HỆ THỐNG KIỂM SOÁT HÀNH TRÌNH CHỦ ĐỘNG (DRCC)</h3>
                        <img src="/images/tss_drcc.jpg" alt="" className="w-full rounded" />
                        <p className="text-gray-700">
                            DRCC giúp xe tự điều chỉnh tốc độ để giữ khoảng cách an toàn với xe phía trước,
                            tự động tăng – giảm tốc theo điều kiện giao thông, rất hữu ích trên cao tốc hoặc đường dài.
                        </p>
                    </div>

                    {/* 6. FDA */}
                    <div className="space-y-2">
                        <h3 className="text-xl font-semibold">6. CẢNH BÁO PHƯƠNG TIỆN PHÍA TRƯỚC KHỞI HÀNH (FDA)</h3>
                        <img src="/images/tss_fda.jpg" alt="" className="w-full rounded" />
                        <p className="text-gray-700">
                            FDA cảnh báo khi xe phía trước đã bắt đầu di chuyển mà tài xế chưa phản ứng.
                            Hệ thống hữu ích trong tình huống dừng đèn đỏ hoặc kẹt xe.
                        </p>
                    </div>

                    {/* 7. PMC */}
                    <div className="space-y-2 pb-10">
                        <h3 className="text-xl font-semibold">7. KIỂM SOÁT VẬN HÀNH CHÂN GA (PMC)</h3>
                        <img src="/images/tss_pmc.jpg" alt="" className="w-full rounded" />
                        <p className="text-gray-700">
                            PMC giúp ngăn chặn các tình huống đạp nhầm chân ga bằng cách kiểm soát gia tốc khi phát hiện vật cản phía trước.
                            Đây là hệ thống rất quan trọng trong khu vực hẹp hoặc khi đỗ xe.
                        </p>
                    </div>

                </div>
            )}
            {/* ----------- TNGA CONTENT ----------- */}
            {tab === "tnga" && (
                <div className="max-w-5xl mx-auto px-4 mt-10 space-y-10">
                    <img src="/images/tnga_banner.jpg" alt="TNGA Banner" className="w-full" />

                    <h1 className="text-3xl font-bold">VỀ TNGA</h1>
                    <p className="text-gray-700">
                        TOYOTA NEW GLOBAL ARCHITECTURE (TNGA) Việc thay đổi của Toyota nhằm tạo ra những chiếc xe tốt hơn bao giờ hết.
                        Thông qua Định hướng thiết kế toàn cầu mới của Toyota (TNGA), Toyota đã tái thiết kế toàn bộ cấu trúc khung gầm
                        cũng cố nền tảng để tạo nên và mang đến cảm giác lái tuyệt vời cho khách hàng.
                    </p>

                    <img src="/images/tnga_intro.jpg" className="w-full rounded" />

                    <h2 className="text-2xl font-semibold mt-6">1. GIỚI THIỆU VỀ ĐỊNH HƯỚNG THIẾT KẾ TOÀN CẦU MỚI CỦA TOYOTA - TNGA</h2>

                    <h3 className="text-xl font-semibold">A. TNGA LÀ GÌ?</h3>
                    <p className="text-gray-700">
                        TNGA là một chương trình đổi mới của Toyota, thay đổi cấu trúc cơ bản của phương tiện. Thông qua TNGA, Toyota đồng thời
                        thiết kế hoàn toàn bộ phận truyền động (động cơ, bộ phận truyền số, HEV) và khung gầm (khung gầm). Với sự cải tiến về sản phẩm,
                        chúng tôi có thể tạo ra một trải nghiệm tuyệt vời hơn và mang đến cảm giác lái mượt mà mà khách hàng mong đợi.
                    </p>
                    <p className="text-gray-700">
                        TNGA được xây dựng dựa trên triết lý QDR – Sức mạnh vượt trội (Nền tảng được chia sẻ trên nhiều mẫu xe) và Nhanh mạnh
                        (Phần thân trên thay đổi theo từng mẫu xe). Là sự kết hợp của triết lý vận hành TNGA, Toyota đã thay đổi cơ cấu của động cơ
                        và hệ thống truyền động, từ đó nâng cao hiệu suất vận hành, sự thoải mái và độ ổn định của xe.
                    </p>
                    <p className="text-gray-700">
                        Là kết quả nghiên cứu lâu dài áp dụng 2 bộ truyền động: một động cơ chạy bằng xăng và một mô tơ chạy điện. Đặc điểm quan
                        trọng nhất của xe Hybrid là khả năng tiết kiệm nhiên liệu, thân thiện môi trường, vận hành mạnh mẽ và yên tĩnh.
                        Hơn nữa, công nghệ pin hybrid là một phần quan trọng tạo nên sự vận hành mạnh mẽ và ổn định trên các dòng xe.
                    </p>

                    <h3 className="text-xl font-semibold">B. Giá trị trọng tâm Toyota tập trung để tạo ra những chiếc xe tốt hơn bao giờ hết</h3>
                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                        <li>
                            Tính thẩm mỹ: Chiếc xe mang đến ấn tượng mạnh mẽ, quyến rũ ngay từ cái nhìn đầu tiên nhờ thiết kế ấn tượng và
                            sự tối ưu cân bằng về chiều cao.
                        </li>
                        <li>
                            Sự thoải mái: Thiết kế nội thất mang đến sự thoải mái, dễ chịu, không gian tiện nghi giúp khách hàng thoải mái tận hưởng
                            từng giây phút cùng chiếc xe.
                        </li>
                        <li>
                            Tính tiện nghi: Nội thất thông minh với nhiều công nghệ mới mang đến cảm giác tiện dụng, thoải mái và dễ dàng vận hành.
                        </li>
                        <li>
                            An toàn: Nội thất hướng đến an toàn tuyệt đối (kết hợp công nghệ an toàn chủ động và an toàn thụ động).
                        </li>
                    </ul>

                    <img src="/images/tnga_triangle.png" className="w-full rounded" />

                    <h2 className="text-2xl font-semibold">2. LỢI ÍCH CỦA TNGA</h2>
                    <p className="text-gray-700">
                        Khả năng vận hành vượt qua sự mong đợi nhờ Định hướng thiết kế toàn cầu mới của Toyota tái định nghĩa cảm giác lái
                        và sự thoải mái cho hành khách.
                    </p>

                    <h3 className="font-semibold text-xl mt-4">Tính linh hoạt:</h3>
                    <p className="text-gray-700">
                        Giảm thiểu các chuyển động thân xe xóc nảy, phân trọng tâm thấp hơn và hệ thống treo hoàn toàn mới
                        để cảm giác lái mượt mà và khả năng xử lý nhanh nhạy hơn.
                    </p>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <img src="/images/tnga_lowcenter.jpg" className="w-full rounded" />
                            <p className="text-center text-gray-700 mt-2">Trọng tâm được hạ thấp làm giảm lực xô ngang</p>
                        </div>
                        <div>
                            <img src="/images/tnga_suspension.jpg" className="w-full rounded" />
                            <p className="text-center text-gray-700 mt-2">
                                Hệ thống treo hoàn toàn mới làm tăng cảm giác lái và cải thiện độ êm ái
                            </p>
                        </div>
                    </div>

                    <h3 className="font-semibold text-xl mt-6">Độ ổn định:</h3>
                    <p className="text-gray-700">Thân xe tăng cường độ cứng vững</p>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <img src="/images/tnga_body_frontrear.jpg" className="w-full rounded" />
                            <p className="text-center text-gray-700 mt-2">Cửa trước và sau</p>
                        </div>
                        <div>
                            <img src="/images/tnga_body_cabin.jpg" className="w-full rounded" />
                            <p className="text-center text-gray-700 mt-2">Vách ngăn khoang hành lý</p>
                        </div>
                    </div>

                    <h3 className="font-semibold text-xl mt-6">Cải thiện tầm nhìn:</h3>
                    <p className="text-gray-700">
                        Bảng điều khiển thấp hơn, cột chữ A nhỏ hơn và cửa sổ cao hơn giúp cải thiện tầm nhìn của người lái.
                    </p>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <img src="/images/tnga_dashboard_low.jpg" className="w-full rounded" />
                            <p className="text-center text-gray-700 mt-2">Bảng điều khiển thấp hơn</p>
                        </div>
                        <div>
                            <img src="/images/tnga_wider_view.jpg" className="w-full rounded" />
                            <p className="text-center text-gray-700 mt-2">Cột chữ A thu gọn lại và cửa sổ rộng hơn</p>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}
