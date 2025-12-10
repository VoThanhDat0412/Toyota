import { useState, useContext } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets";

const AddConsultant = () => {
  const { backendUrl } = useContext(AppContext);

  const [image, setImage] = useState(null);
  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [category, setCategory] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const resetForm = () => {
    setName("");
    setPosition("");
    setCategory("");
    setEmail("");
    setPhone("");
    setImage(null);
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (!name.trim() || !category.trim()) {
      toast.warning("Vui lòng nhập đầy đủ tên và loại tư vấn!");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("position", position.trim());
      formData.append("category", category.trim());
      formData.append("email", email.trim());
      formData.append("phone", phone.trim());
      if (image) formData.append("image", image);

      const res = await axios.post(
        `${backendUrl}/api/consultants/add`,
        formData
      );

      if (res.data.success) {
        toast.success("✅ Đã thêm tư vấn viên thành công!");
        resetForm();
      } else {
        toast.error(res.data.message || "Không thể thêm tư vấn viên!");
      }
    } catch (error) {
      toast.error("❌ Lỗi khi gửi dữ liệu lên máy chủ!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className="m-5 w-full">
      <p className="mb-3 text-lg font-medium">Thêm Tư Vấn Viên</p>

      <div className="bg-white px-8 py-8 border rounded w-full max-w-4xl max-h-[80vh] overflow-y-scroll">
        {/* Upload ảnh */}
        <div className="flex items-center gap-4 mb-8 text-gray-500">
          <label htmlFor="consultant-img" className="cursor-pointer">
            <img
              className="w-16 h-16 bg-gray-100 rounded-full object-cover"
              src={image ? URL.createObjectURL(image) : assets.upload_area}
              alt="upload"
            />
          </label>
          <input
            onChange={(e) => setImage(e.target.files[0])}
            type="file"
            id="consultant-img"
            hidden
            accept="image/*"
          />
          <p>Tải lên ảnh<br />tư vấn viên</p>
        </div>

        {/* Form chia 2 cột */}
        <div className="flex flex-col lg:flex-row items-start gap-10 text-gray-600">
          {/* Cột trái */}
          <div className="w-full lg:flex-1 flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <p>Họ và tên</p>
              <input
                onChange={(e) => setName(e.target.value)}
                value={name}
                className="border rounded px-3 py-2"
                type="text"
                placeholder="Nhập tên tư vấn viên"
                required
              />
            </div>

            <div className="flex flex-col gap-1">
              <p>Email</p>
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                className="border rounded px-3 py-2"
                type="email"
                placeholder="Nhập email"
              />
            </div>

            <div className="flex flex-col gap-1">
              <p>Số điện thoại</p>
              <input
                onChange={(e) => setPhone(e.target.value)}
                value={phone}
                className="border rounded px-3 py-2"
                type="text"
                placeholder="Nhập số điện thoại"
              />
            </div>
          </div>

          {/* Cột phải */}
          <div className="w-full lg:flex-1 flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <p>Chức vụ</p>
              <input
                onChange={(e) => setPosition(e.target.value)}
                value={position}
                className="border rounded px-3 py-2"
                type="text"
                placeholder="VD: Cố vấn bảo hiểm, tư vấn bán hàng..."
              />
            </div>

            <div className="flex flex-col gap-1">
              <p>Loại tư vấn</p>
              <select
                onChange={(e) => setCategory(e.target.value)}
                value={category}
                className="border rounded px-2 py-2"
                required
              >
                <option value="">-- Chọn loại tư vấn --</option>
                <option value="Tư Vấn Xe Mới">Tư Vấn Xe Mới</option>
                <option value="Tư Vấn Xe Đã Qua Sử Dụng">Tư Vấn Xe Đã Qua Sử Dụng</option>
                <option value="Cố Vấn Dịch Vụ">Cố Vấn Dịch Vụ</option>
                <option value="Tư Vấn Bảo Hiểm">Tư Vấn Bảo Hiểm</option>
              </select>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`px-10 py-3 mt-6 rounded-full text-white transition 
            ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-primary hover:bg-primary/90"}`}
        >
          {loading ? "Đang thêm..." : "Thêm tư vấn viên"}
        </button>
      </div>
    </form>
  );
};

export default AddConsultant;
