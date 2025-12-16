import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { AppContext } from "../../context/AppContext";
import { Mail, Phone, User, Calendar, Trash2, Loader, MessageSquare } from "lucide-react";

const AdminContact = () => {
  const { backendUrl, adminToken } = useContext(AppContext);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const fetchContacts = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${backendUrl}/api/contacts`, {
        headers: { Authorization: `Bearer ${adminToken}` },
      });

      if (res.data.success) {
        setContacts(res.data.contacts.reverse());
      } else {
        toast.error(res.data.message || "Không thể tải danh sách liên hệ.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Lỗi khi tải danh sách liên hệ.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa yêu cầu này không?")) return;

    try {
      const res = await axios.delete(`${backendUrl}/api/contacts/${id}`, {
        headers: { Authorization: `Bearer ${adminToken}` },
      });

      if (res.data.success) {
        toast.success("Đã xóa yêu cầu liên hệ!");
        setContacts((prev) => prev.filter((c) => c._id !== id));
      } else {
        toast.error(res.data.message || "Không thể xóa yêu cầu liên hệ.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Lỗi khi xóa yêu cầu liên hệ.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* HEADER */}
      <div className="bg-gradient-to-r from-[#EB0A1E] to-[#C00818] shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-4">
            <MessageSquare className="w-12 h-12 text-white" />
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white">
                Quản lý Liên hệ
              </h1>
              <p className="text-red-100 text-sm sm:text-base mt-1">
                Danh sách yêu cầu từ khách hàng
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* STATS */}
        <div className="mb-6 bg-white rounded-lg shadow-md p-4 border-l-4 border-[#EB0A1E]">
          <p className="text-gray-600">
            Tổng số yêu cầu: <span className="font-bold text-[#EB0A1E] text-xl ml-2">{contacts.length}</span>
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <Loader className="w-12 h-12 text-[#EB0A1E] animate-spin mx-auto mb-4" />
              <p className="text-gray-600">Đang tải dữ liệu...</p>
            </div>
          </div>
        ) : contacts.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-lg">Chưa có yêu cầu liên hệ nào.</p>
          </div>
        ) : (
          <>
            {/* TABLE FOR LARGE SCREENS */}
            <div className="hidden lg:block bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-gray-800 to-gray-900 text-white">
                    <tr>
                      <th className="px-4 py-4 text-left font-semibold w-48">Khách hàng</th>
                      <th className="px-4 py-4 text-left font-semibold w-40">Liên hệ</th>
                      <th className="px-4 py-4 text-left font-semibold">Nội dung</th> 
                      <th className="px-4 py-4 text-left font-semibold w-32">Ngày gửi</th>
                      <th className="px-4 py-4 text-center font-semibold w-28">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {contacts.map((c) => (
                      <tr key={c._id} className="hover:bg-red-50 transition-colors">
                        <td className="px-4 py-4 align-top">
                          <div className="flex items-start gap-2">
                            <div className="w-8 h-8 bg-[#EB0A1E] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                              <User className="w-4 h-4 text-white" />
                            </div>
                            <span className="font-semibold text-gray-800 pt-1">{c.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-4 align-top">
                          <div className="flex flex-col gap-1 text-gray-600 text-sm">
                            <div className="flex items-center gap-2">
                              <Mail className="w-3 h-3 text-gray-400 flex-shrink-0" />
                              <span className="truncate max-w-[150px]" title={c.email}>{c.email || "-"}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone className="w-3 h-3 text-gray-400 flex-shrink-0" />
                              <span>{c.phone || "-"}</span>
                            </div>
                          </div>
                        </td>
                        
                        <td className="px-4 py-4 align-top">
                          <p className="text-gray-700 text-sm whitespace-pre-wrap break-words">
                            {c.message || "(Không có nội dung)"}
                          </p>
                        </td>
                        {/* ------------------ */}

                        <td className="px-4 py-4 align-top">
                          <div className="flex items-center gap-2 text-gray-500 text-sm">
                            <Calendar className="w-4 h-4 flex-shrink-0" />
                            <span className="whitespace-nowrap">{new Date(c.createdAt).toLocaleString("vi-VN").split(" ")[1]} <br/> {new Date(c.createdAt).toLocaleDateString("vi-VN")}</span>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-center align-top">
                          <button
                            onClick={() => handleDelete(c._id)}
                            className="inline-flex items-center gap-1 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
                          >
                            <Trash2 className="w-4 h-4" />
                            Xóa
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* CARDS FOR MOBILE/TABLET */}
            <div className="lg:hidden space-y-4">
              {contacts.map((c) => (
                <div key={c._id} className="bg-white rounded-lg shadow-md overflow-hidden border-l-4 border-[#EB0A1E]">
                  <div className="p-4">
                    {/* CUSTOMER INFO */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-[#EB0A1E] rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-800">{c.name}</h3>
                        <p className="text-xs text-gray-500 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(c.createdAt).toLocaleString("vi-VN")}
                        </p>
                      </div>
                    </div>

                    {/* CONTACT DETAILS */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        <span className="text-gray-600 break-all">{c.email || "-"}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        <span className="text-gray-600">{c.phone || "-"}</span>
                      </div>
                    </div>

                    {/* MESSAGE */}
                    <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-700 whitespace-pre-wrap break-words">
                        {c.message || "(Không có nội dung)"}
                      </p>
                    </div>

                    {/* DELETE BUTTON */}
                    <button
                      onClick={() => handleDelete(c._id)}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
                    >
                      <Trash2 className="w-4 h-4" />
                      Xóa yêu cầu
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminContact;