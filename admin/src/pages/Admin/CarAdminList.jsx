import { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import { AdminContext } from "../../context/AdminContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Car, Plus, Edit2, Trash2, Search, Loader } from "lucide-react";

const CarAdminList = () => {
  const { backendUrl } = useContext(AppContext);
  const { aToken } = useContext(AdminContext);
  const navigate = useNavigate();

  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchCars = async () => {
    try {
      const response = await fetch(`${backendUrl}/api/admin/cars`, {
        headers: { atoken: aToken },
      });
      const data = await response.json();

      if (data.success) {
        setCars(data.cars);
      } else {
        toast.error("Không thể tải danh sách xe");
      }
    } catch (err) {
      toast.error("Lỗi server!");
    } finally {
      setLoading(false);
    }
  };

  const deleteCar = async (id) => {
    if (!window.confirm("Bạn có chắc xoá xe này?")) return;

    try {
      const response = await fetch(`${backendUrl}/api/admin/cars/${id}`, {
        method: "DELETE",
        headers: { atoken: aToken },
      });
      const data = await response.json();

      if (data.success) {
        toast.success("Xoá xe thành công");
        setCars((prev) => prev.filter((item) => item._id !== id));
      }
    } catch (err) {
      toast.error("Không xoá được xe!");
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const filteredCars = cars.filter(car =>
    car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    car.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <Loader className="w-12 h-12 text-[#EB0A1E] animate-spin mx-auto mb-4" />
          <p className="text-gray-600 text-lg">Đang tải danh sách xe...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* HEADER */}
      <div className="bg-gradient-to-r from-[#EB0A1E] to-[#C00818] shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Car className="w-12 h-12 text-white" />
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-white">
                  Quản lý Xe
                </h1>
                <p className="text-red-100 text-sm sm:text-base mt-1">
                  Danh sách xe Toyota
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate("/add-car")}
              className="flex items-center gap-2 px-6 py-3 bg-white text-[#EB0A1E] rounded-lg shadow-lg hover:bg-gray-100 transition-colors font-semibold"
            >
              <Plus className="w-5 h-5" />
              Thêm xe mới
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* SEARCH & STATS */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Tìm kiếm theo tên xe hoặc danh mục..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#EB0A1E] focus:outline-none transition-colors"
            />
          </div>
          <div className="bg-white rounded-lg shadow-md px-6 py-3 border-l-4 border-[#EB0A1E] flex items-center">
            <p className="text-gray-600">
              Tổng số xe: <span className="font-bold text-[#EB0A1E] text-xl ml-2">{filteredCars.length}</span>
            </p>
          </div>
        </div>

        {/* TABLE FOR DESKTOP */}
        <div className="hidden xl:block bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-800 to-gray-900 text-white">
                <tr>
                  <th className="px-4 py-4 text-left font-semibold">Hình ảnh</th>
                  <th className="px-4 py-4 text-left font-semibold">Tên xe</th>
                  <th className="px-4 py-4 text-left font-semibold">Danh mục</th>
                  <th className="px-4 py-4 text-center font-semibold">Hộp số</th>
                  <th className="px-4 py-4 text-center font-semibold">Nhiên liệu</th>
                  <th className="px-4 py-4 text-center font-semibold">Chỗ ngồi</th>
                  <th className="px-4 py-4 text-right font-semibold">Giá</th>
                  <th className="px-4 py-4 text-center font-semibold w-44">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredCars.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="px-6 py-12 text-center">
                      <Car className="w-16 h-16 text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-500 text-lg">
                        {searchTerm ? "Không tìm thấy xe nào" : "Chưa có xe nào"}
                      </p>
                    </td>
                  </tr>
                ) : (
                  filteredCars.map((car) => (
                    <tr key={car._id} className="hover:bg-red-50 transition-colors">
                      <td className="px-4 py-4">
                        <img
                          src={car.image}
                          alt={car.name}
                          className="w-24 h-16 object-cover rounded-lg shadow-md border-2 border-gray-200"
                        />
                      </td>
                      <td className="px-4 py-4">
                        <span className="font-semibold text-gray-800">{car.name}</span>
                      </td>
                      <td className="px-4 py-4 text-gray-600">{car.category}</td>
                      <td className="px-4 py-4 text-center text-gray-600">{car.transmission}</td>
                      <td className="px-4 py-4 text-center text-gray-600">{car.fuel}</td>
                      <td className="px-4 py-4 text-center">
                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                          {car.seats} chỗ
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <span className="text-[#EB0A1E] font-bold text-lg">
                          {car.price?.toLocaleString("vi-VN")} ₫
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => navigate(`/add-car?id=${car._id}`)}
                            className="flex items-center gap-1 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                          >
                            <Edit2 className="w-4 h-4" />
                            Sửa
                          </button>
                          <button
                            onClick={() => deleteCar(car._id)}
                            className="flex items-center gap-1 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                            Xoá
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* CARDS FOR MOBILE/TABLET */}
        <div className="xl:hidden space-y-4">
          {filteredCars.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <Car className="w-16 h-16 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">
                {searchTerm ? "Không tìm thấy xe nào" : "Chưa có xe nào"}
              </p>
            </div>
          ) : (
            filteredCars.map((car) => (
              <div key={car._id} className="bg-white rounded-lg shadow-md overflow-hidden border-l-4 border-[#EB0A1E]">
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{car.name}</h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Danh mục:</span>
                      <span className="font-medium">{car.category}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Hộp số:</span>
                      <span className="font-medium">{car.transmission}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Nhiên liệu:</span>
                      <span className="font-medium">{car.fuel}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Chỗ ngồi:</span>
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
                        {car.seats} chỗ
                      </span>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t">
                      <span className="text-gray-600">Giá:</span>
                      <span className="text-[#EB0A1E] font-bold text-xl">
                        {car.price?.toLocaleString("vi-VN")} ₫
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => navigate(`/add-car?id=${car._id}`)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                    >
                      <Edit2 className="w-4 h-4" />
                      Sửa
                    </button>
                    <button
                      onClick={() => deleteCar(car._id)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
                    >
                      <Trash2 className="w-4 h-4" />
                      Xoá
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CarAdminList;