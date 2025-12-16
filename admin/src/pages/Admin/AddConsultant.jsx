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
        toast.success("Đã thêm tư vấn viên thành công!");
        resetForm();
      } else {
        toast.error(res.data.message || "Không thể thêm tư vấn viên!");
      }
    } catch (error) {
      toast.error("Lỗi khi gửi dữ liệu lên máy chủ!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            ✨ Thêm Tư Vấn Viên Mới
          </h1>
          <p className="text-gray-600">
            Điền thông tin chi tiết để thêm tư vấn viên vào hệ thống
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
          <form onSubmit={onSubmitHandler} className="space-y-8">
            {/* Image Upload Section */}
            <div className="flex flex-col items-center">
              <label htmlFor="consultant-img" className="cursor-pointer group">
                <div className="relative">
                  <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gray-200 group-hover:border-indigo-500 transition-all shadow-lg group-hover:shadow-xl">
                    <img
                      className="w-full h-full object-cover"
                      src={image ? URL.createObjectURL(image) : assets.upload_area}
                      alt="upload"
                    />
                  </div>
                  <div className="absolute bottom-0 right-0 bg-indigo-600 text-white p-2 rounded-full shadow-lg group-hover:bg-indigo-700 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                </div>
              </label>
              <input
                onChange={(e) => setImage(e.target.files[0])}
                type="file"
                id="consultant-img"
                hidden
                accept="image/*"
              />
              <p className="text-gray-600 mt-4 text-center font-medium">
                Tải lên ảnh đại diện tư vấn viên
              </p>
              <p className="text-gray-400 text-sm mt-1">
                PNG, JPG hoặc JPEG (tối đa 5MB)
              </p>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column */}
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Họ và tên <span className="text-red-500">*</span>
                  </label>
                  <input
                    onChange={(e) => setName(e.target.value)}
                    value={name}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                    type="text"
                    placeholder="Nhập họ và tên đầy đủ"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                      </svg>
                    </div>
                    <input
                      onChange={(e) => setEmail(e.target.value)}
                      value={email}
                      className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                      type="email"
                      placeholder="example@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Số điện thoại
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <input
                      onChange={(e) => setPhone(e.target.value)}
                      value={phone}
                      className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                      type="text"
                      placeholder="0123 456 789"
                    />
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Chức vụ
                  </label>
                  <input
                    onChange={(e) => setPosition(e.target.value)}
                    value={position}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                    type="text"
                    placeholder="VD: Cố vấn bảo hiểm, Tư vấn bán hàng..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Loại tư vấn <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      onChange={(e) => setCategory(e.target.value)}
                      value={category}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none appearance-none bg-white cursor-pointer"
                      required
                    >
                      <option value="">-- Chọn loại tư vấn --</option>
                      <option value="Tư Vấn Xe Mới">🚗 Tư Vấn Xe Mới</option>
                      <option value="Tư Vấn Xe Đã Qua Sử Dụng">🔄 Tư Vấn Xe Đã Qua Sử Dụng</option>
                      <option value="Cố Vấn Dịch Vụ">🔧 Cố Vấn Dịch Vụ</option>
                      <option value="Tư Vấn Bảo Hiểm">🛡️ Tư Vấn Bảo Hiểm</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="pt-10">
                  <div className="bg-gradient-to-br from-indigo-50 to-cyan-50 rounded-lg p-4 border border-indigo-100">
                    <p className="text-sm text-gray-600 flex items-start gap-2">
                      <svg className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                      </svg>
                      <span>
                        <strong>Lưu ý:</strong> Các trường có dấu (<span className="text-red-500">*</span>) là bắt buộc phải điền
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-4 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={resetForm}
                disabled={loading}
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                 Làm mới
              </button>
              <button
                type="submit"
                disabled={loading}
                className={`flex-1 px-6 py-3 rounded-xl text-white font-semibold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 ${
                  loading 
                    ? "bg-gray-400 cursor-not-allowed" 
                    : "bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-700 hover:to-cyan-700"
                }`}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Đang xử lý...
                  </span>
                ) : (
                  " Thêm tư vấn viên"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddConsultant;