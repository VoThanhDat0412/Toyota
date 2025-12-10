import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AppContext } from "../../context/AppContext";
import { toast } from "react-toastify";

const ConsultantsList = () => {
  const { backendUrl } = useContext(AppContext);
  const [list, setList] = useState([]);
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    position: "",
    category: "",
    email: "",
    phone: "",
    image: null,
  });

  // 🔹 Lấy danh sách
  const fetchConsultants = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/consultants`);
      if (res.data.success) setList(res.data.consultants);
    } catch {
      toast.error("Lỗi khi tải danh sách tư vấn viên");
    }
  };

  // 🔹 Xóa
  const handleDelete = async (id) => {
    if (!confirm("Xác nhận xóa tư vấn viên này?")) return;
    try {
      const res = await axios.delete(`${backendUrl}/api/consultants/${id}`);
      if (res.data.success) {
        toast.success("Đã xóa tư vấn viên");
        fetchConsultants();
      }
    } catch {
      toast.error("Không thể xóa!");
    }
  };

  // 🔹 Mở popup sửa
  const openEdit = (consultant) => {
    setEditing(consultant._id);
    setEditForm({
      name: consultant.name,
      position: consultant.position,
      category: consultant.category,
      email: consultant.email,
      phone: consultant.phone,
      image: null,
    });
  };

  // 🔹 Xử lý thay đổi input
  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm({ ...editForm, [name]: value });
  };

  // 🔹 Cập nhật
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      Object.entries(editForm).forEach(([key, value]) => {
        if (value) formData.append(key, value);
      });

      const res = await axios.put(
        `${backendUrl}/api/consultants/${editing}`,
        formData
      );

      if (res.data.success) {
        toast.success("Cập nhật thành công!");
        setEditing(null);
        fetchConsultants();
      } else {
        toast.error("Không thể cập nhật!");
      }
    } catch {
      toast.error("Lỗi khi cập nhật!");
    }
  };

  useEffect(() => {
    fetchConsultants();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="p-5">
      <h2 className="text-2xl font-semibold mb-4">Danh sách tư vấn viên</h2>
      <div className="grid sm:grid-cols-5 lg:grid-cols-5 gap-4">
        {list.map((c) => (
          <div
            key={c._id}
            className="p-4 bg-white rounded-lg shadow-md relative"
          >
            <img
              src={c.image}
              alt={c.name}
              className="w-24 h-24 object-cover rounded-full mx-auto"
            />
            <h3 className="text-lg font-semibold text-center mt-2">{c.name}</h3>
            <p className="text-center text-sm text-gray-600">{c.position}</p>
            <p className="text-center text-sm">{c.category}</p>
            <p className="text-center text-sm">{c.phone}</p>
            <p className="text-center text-xs text-gray-500">{c.email}</p>

            <div className="flex gap-2 mt-3">
              <button
                onClick={() => openEdit(c)}
                className="bg-blue-500 text-white flex-1 py-1 rounded"
              >
                Sửa
              </button>
              <button
                onClick={() => handleDelete(c._id)}
                className="bg-red-500 text-white flex-1 py-1 rounded"
              >
                Xóa
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Popup sửa */}
      {editing && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <form
            onSubmit={handleEditSubmit}
            className="bg-white p-6 rounded-lg w-full max-w-md"
          >
            <h3 className="text-xl font-semibold mb-4">Chỉnh sửa tư vấn viên</h3>

            <input
              type="text"
              name="name"
              value={editForm.name}
              onChange={handleEditChange}
              placeholder="Họ và tên"
              className="border rounded px-3 py-2 w-full mb-3"
              required
            />
            <input
              type="text"
              name="position"
              value={editForm.position}
              onChange={handleEditChange}
              placeholder="Chức vụ"
              className="border rounded px-3 py-2 w-full mb-3"
            />
            <input
              type="email"
              name="email"
              value={editForm.email}
              onChange={handleEditChange}
              placeholder="Email"
              className="border rounded px-3 py-2 w-full mb-3"
            />
            <input
              type="text"
              name="phone"
              value={editForm.phone}
              onChange={handleEditChange}
              placeholder="Số điện thoại"
              className="border rounded px-3 py-2 w-full mb-3"
            />
            <div>         
              <select 
              type="text"
              name="category"
              value={editForm.category}
              onChange={handleEditChange}
              className="border rounded px-2 py-2 w-full mb-3"
              required
              >
                <option value="Tư Vấn Xe Mới">Tư Vấn Xe Mới</option>
                <option value="Tư Vấn Xe Đã Qua Sử Dụng">Tư Vấn Xe Đã Qua Sử Dụng</option>
                <option value="Cố Vấn Dịch Vụ">Cố Vấn Dịch Vụ</option>
                <option value="Tư Vấn Bảo Hiểm">Tư Vấn Bảo Hiểm</option>
              </select>
            </div>


            <input
              type="file"
              onChange={(e) =>
                setEditForm({ ...editForm, image: e.target.files[0] })
              }
              className="mb-3"
            />

            <div className="flex gap-3 mt-4">
              <button
                type="submit"
                className="bg-green-500 text-white flex-1 py-2 rounded"
              >
                Lưu thay đổi
              </button>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="bg-gray-400 text-white flex-1 py-2 rounded"
              >
                Hủy
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default ConsultantsList;
