import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";

const AddService = () => {
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
  });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const id = searchParams.get("id");

  // 🟡 Nếu có id → đang sửa → load dịch vụ cũ
  useEffect(() => {
    if (id) {
      axios
        .get("http://localhost:4000/api/service/list")
        .then((res) => {
          const svc = res.data.data.find((x) => x._id === id);
          if (svc) {
            setForm({
              name: svc.name,
              price: svc.price,
              description: svc.description,
            });
            setPreview(svc.image);
          }
        })
        .catch(() => toast.error("Không thể tải thông tin dịch vụ"));
    }
  }, [id]);

  // 🟢 Khi người dùng chọn ảnh
  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    setFile(selected);
    if (selected) {
      const reader = new FileReader();
      reader.onload = () => setPreview(reader.result);
      reader.readAsDataURL(selected);
    } else {
      setPreview(null);
    }
  };

  // 🟢 Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!form.name || !form.price)
        return toast.warn("Vui lòng nhập đầy đủ thông tin!");

      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("price", form.price);
      formData.append("description", form.description);
      if (file) formData.append("image", file);

      let res;
      if (id) {
        res = await axios.put(`http://localhost:4000/api/service/update/${id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        res = await axios.post("http://localhost:4000/api/service/add", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      if (res.data.success) {
        toast.success(id ? "Cập nhật dịch vụ thành công!" : "Thêm dịch vụ thành công!");
        navigate("/admin/services");
      } else {
        toast.error(res.data.message || "Lỗi khi lưu dịch vụ!");
      }
    } catch (err) {
      console.error(err);
      toast.error("Lỗi khi lưu dịch vụ!");
    }
  };

  return (
    <div className="p-5">
      <h2 className="text-2xl font-semibold mb-4">
        {id ? "Chỉnh sửa dịch vụ" : "Thêm dịch vụ mới"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
        {/* Tên dịch vụ */}
        <div>
          <label className="block font-medium mb-1">Tên dịch vụ</label>
          <input
            type="text"
            className="border p-2 w-full rounded"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>

        {/* Giá */}
        <div>
          <label className="block font-medium mb-1">Giá (VND)</label>
          <input
            type="number"
            className="border p-2 w-full rounded"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            required
          />
        </div>

        {/* Mô tả */}
        <div>
          <label className="block font-medium mb-1">Mô tả</label>
          <textarea
            className="border p-2 w-full rounded"
            rows="3"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>

        {/* Ảnh */}
        <div>
          <label className="block font-medium mb-1">Hình ảnh</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="border p-2 w-full rounded"
          />
          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="mt-3 w-48 h-32 object-cover rounded border"
            />
          )}
        </div>

        {/* Nút submit */}
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          {id ? "Lưu thay đổi" : "Thêm dịch vụ"}
        </button>
      </form>
    </div>
  );
};

export default AddService;
