import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AppContext } from "../context/AppContext.jsx";
import { useNavigate } from "react-router-dom";

const ConsultantsPage = () => {
  const { backendUrl } = useContext(AppContext);
  const navigate = useNavigate(); // ⭐ Thêm navigate

  const [consultants, setConsultants] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔹 Lấy danh sách tư vấn viên
  useEffect(() => {
    const fetchConsultants = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${backendUrl}/api/consultants`);
        if (res.data.success) {
          const all = res.data.consultants;

          setConsultants(all);

          const uniqueCategories = [
            ...new Set(all.map((c) => c.category?.trim()).filter(Boolean)),
          ];

          setCategories(uniqueCategories);
          setActiveCategory(uniqueCategories[0] || "");
        }
      } catch (err) {
        console.error("Lỗi tải tư vấn viên:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchConsultants();
  }, [backendUrl]);

  const filtered = consultants.filter(
    (c) => c.category?.trim() === activeCategory
  );

  return (
    <div className="py-10 px-4 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-6">
        HÃY LIÊN HỆ VỚI CHÚNG TÔI
      </h2>

      {/* Tabs danh mục */}
      <div className="flex flex-wrap justify-center gap-6 mb-8 border-b">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`pb-2 font-medium text-lg border-b-4 transition-colors ${
              activeCategory === cat
                ? "border-red-500 text-black"
                : "border-transparent text-gray-500 hover:text-black"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Nội dung */}
      {loading ? (
        <p className="text-center text-gray-500">Đang tải dữ liệu...</p>
      ) : filtered.length > 0 ? (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map((c) => (
            <div
              key={c._id}
              className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition"
            >
              <div className="w-20 h-20 mx-auto rounded-full overflow-hidden">
                <img
                  src={c.image}
                  alt={c.name}
                  className="object-cover w-full h-full"
                />
              </div>

              <p className="mt-3 font-semibold text-center">{c.name}</p>
              <p className="text-sm text-center text-gray-600">{c.position}</p>
              <p className="text-sm text-center">{c.phone}</p>
              <p className="text-xs text-center text-gray-500">{c.email}</p>

              {/* ⭐ Nút điều hướng */}
              <p
                onClick={() =>
                  navigate("/contact-consultant", {
                    state: { consultant: c },
                  })
                }
                className="mt-2 text-red-500 text-center text-sm font-medium cursor-pointer hover:underline"
              >
                Yêu cầu tư vấn
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">
          Không có tư vấn viên nào trong danh mục này.
        </p>
      )}
    </div>
  );
};

export default ConsultantsPage;
