import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Trash2, Search, Package } from "lucide-react";

const ServiceList = () => {
  const [services, setServices] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchServices = async () => {
    try {
      const res = await fetch("http://localhost:4000/api/service/all");
      const data = await res.json();
      if (data.success) {
        setServices(data.services);
      } else {
        toast.error("Không thể tải danh sách dịch vụ!");
      }
    } catch (error) {
      console.error(error);
      toast.error("Không thể tải danh sách dịch vụ!");
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa dịch vụ này?")) {
      try {
        const res = await fetch(`http://localhost:4000/api/service/delete/${id}`, {
          method: "DELETE"
        });
        const data = await res.json();
        if (data.success) {
          toast.success("Xóa thành công!");
          fetchServices();
        } else {
          toast.error("Không thể xóa dịch vụ!");
        }
      } catch {
        toast.error("Lỗi kết nối tới server!");
      }
    }
  };

  const filteredServices = services.filter(srv =>
    srv.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* HEADER */}
      <div className="bg-gradient-to-r from-[#EB0A1E] to-[#C00818] shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                Danh sách Dịch vụ
              </h1>
              <p className="text-red-100 text-sm sm:text-base">
                Quản lý các dịch vụ của Toyota
              </p>
            </div>
            <Package className="w-12 h-12 sm:w-16 sm:h-16 text-white opacity-80" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* SEARCH BAR */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Tìm kiếm dịch vụ..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#EB0A1E] focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* STATS */}
        <div className="mb-6 bg-white rounded-lg shadow-md p-4 border-l-4 border-[#EB0A1E]">
          <p className="text-gray-600">
            Tổng số dịch vụ: <span className="font-bold text-[#EB0A1E] text-lg">{filteredServices.length}</span>
          </p>
        </div>

        {/* TABLE FOR DESKTOP */}
        <div className="hidden lg:block bg-white rounded-lg shadow-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-800 to-gray-900 text-white">
              <tr>
                <th className="px-6 py-4 text-left font-semibold">Tên dịch vụ</th>
                <th className="px-6 py-4 text-left font-semibold">Mô tả</th>
                <th className="px-6 py-4 text-center font-semibold w-56">Hình ảnh</th>
                <th className="px-6 py-4 text-center font-semibold w-32">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredServices.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-6 py-12 text-center">
                    <Package className="w-16 h-16 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500 text-lg">Chưa có dịch vụ nào.</p>
                  </td>
                </tr>
              ) : (
                filteredServices.map((srv) => (
                  <tr key={srv._id} className="hover:bg-red-50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-semibold text-gray-800 text-lg">{srv.name}</span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {srv.description}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center">
                        {srv.image ? (
                          <img
                            src={srv.image}
                            alt={srv.name}
                            className="w-40 h-24 object-cover rounded-lg shadow-md border-2 border-gray-200"
                          />
                        ) : (
                          <div className="w-40 h-24 bg-gray-100 rounded-lg flex items-center justify-center">
                            <Package className="w-10 h-10 text-gray-300" />
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => handleDelete(srv._id)}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors font-medium"
                      >
                        <Trash2 className="w-4 h-4" />
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* CARDS FOR MOBILE/TABLET */}
        <div className="lg:hidden space-y-4">
          {filteredServices.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">Chưa có dịch vụ nào.</p>
            </div>
          ) : (
            filteredServices.map((srv) => (
              <div key={srv._id} className="bg-white rounded-lg shadow-md overflow-hidden border-l-4 border-[#EB0A1E]">
                {srv.image && (
                  <img
                    src={srv.image}
                    alt={srv.name}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-4">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{srv.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{srv.description}</p>
                  <button
                    onClick={() => handleDelete(srv._id)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors font-medium"
                  >
                    <Trash2 className="w-4 h-4" />
                    Xóa dịch vụ
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ServiceList;