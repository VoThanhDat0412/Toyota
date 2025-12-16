import { useState, useContext, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { AppContext } from "../../context/AppContext";
import { AdminContext } from "../../context/AdminContext";
import { assets } from "../../assets/assets";
import { useNavigate, useLocation } from "react-router-dom";

const AddOrEditCar = () => {
  const { backendUrl } = useContext(AppContext);
  const { aToken } = useContext(AdminContext);

  const navigate = useNavigate();
  const { search } = useLocation();
  const carId = new URLSearchParams(search).get("id");

  const isEditMode = Boolean(carId);

  const categories = ["SEDAN", "SUV", "ĐA DỤNG", "BÁN TẢI", "HATCHBACK"];

  const [carImg, setCarImg] = useState(null);
  const [imgPreview, setImgPreview] = useState("");

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [origin, setOrigin] = useState("");
  const [bodyStyle, setBodyStyle] = useState("");
  const [transmission, setTransmission] = useState("");
  const [fuel, setFuel] = useState("");
  const [seats, setSeats] = useState("");
  const [price, setPrice] = useState("");

  const fetchCar = async () => {
    try {
      const { data } = await axios.get(
        `${backendUrl}/api/admin/cars/${carId}`,
        { headers: { atoken: aToken } }
      );

      if (data.success) {
        const car = data.car;

        setName(car.name);
        setCategory(car.category);
        setOrigin(car.origin);
        setBodyStyle(car.bodyStyle);
        setTransmission(car.transmission);
        setFuel(car.fuel);
        setSeats(car.seats);
        setPrice(car.price);
        setImgPreview(car.image);
      }
    } catch {
      toast.error("Không thể tải thông tin xe");
    }
  };

  useEffect(() => {
    if (isEditMode) fetchCar();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      if (carImg) formData.append("image", carImg);

      formData.append("name", name);
      formData.append("category", category);
      formData.append("origin", origin);
      formData.append("bodyStyle", bodyStyle);
      formData.append("transmission", transmission);
      formData.append("fuel", fuel);
      formData.append("seats", Number(seats));
      formData.append("price", Number(price));

      let data = null;

      if (isEditMode) {
        const res = await axios.put(
          `${backendUrl}/api/admin/cars/${carId}`,
          formData,
          {
            headers: {
              atoken: aToken,
              "Content-Type": "multipart/form-data",
            },
          }
        );

        data = res.data;

        if (data.success) {
          toast.success("Cập nhật xe thành công!");
          navigate("/car-list");
        }
      } else {
        if (!carImg) return toast.error("Chưa chọn ảnh!");

        const res = await axios.post(
          `${backendUrl}/api/admin/cars`,
          formData,
          {
            headers: {
              atoken: aToken,
              "Content-Type": "multipart/form-data",
            },
          }
        );

        data = res.data;

        if (data.success) {
          toast.success("Thêm xe thành công!");
          navigate("/car-list");
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Lỗi xử lý xe!");
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 p-8">

      {/* HEADER */}
      <div className="max-w-5xl mx-auto mb-8 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-700">
          {isEditMode ? "Sửa thông tin xe" : "Thêm xe mới"}
        </h1>

        <button
          onClick={() => navigate("/car-list")}
          className="px-5 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800"
        >
          Quay lại
        </button>
      </div>

      {/* FORM WRAPPER */}
      <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-2xl p-10">

        {/* IMAGE UPLOAD */}
        <div className="flex items-center gap-6 mb-10">
          <label htmlFor="car-img">
            <img
              className="w-40 h-40 bg-gray-100 rounded-xl object-cover shadow cursor-pointer hover:scale-105 transition"
              src={
                carImg
                  ? URL.createObjectURL(carImg)
                  : imgPreview || assets.upload_area
              }
              alt="car"
            />
          </label>

          <input
            onChange={(e) => setCarImg(e.target.files[0])}
            type="file"
            id="car-img"
            hidden
          />

          <div className="text-gray-600">
            <p className="font-medium text-lg">Ảnh xe</p>
            <p>Nhấn vào hình để chọn ảnh</p>
          </div>
        </div>

        {/* FORM GRID */}
        <form onSubmit={onSubmitHandler} className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* LEFT */}
          <div className="flex flex-col gap-4">

            <div>
              <p className="font-medium">Tên xe</p>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border rounded-lg px-4 py-3"
                placeholder="VD: Toyota Vios"
                required
              />
            </div>

            <div>
              <p className="font-medium">Danh mục</p>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full border rounded-lg px-4 py-3"
                required
              >
                <option value="">-- Chọn danh mục --</option>
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <p className="font-medium">Xuất xứ</p>
              <input
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="w-full border rounded-lg px-4 py-3"
                placeholder="VD: Nhật Bản"
                required
              />
            </div>

            <div>
              <p className="font-medium">Giá (VNĐ)</p>
              <input
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full border rounded-lg px-4 py-3"
                type="number"
                placeholder="VD: 700000000"
                required
              />
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex flex-col gap-4">

            <div>
              <p className="font-medium">Kiểu dáng</p>
              <input
                value={bodyStyle}
                onChange={(e) => setBodyStyle(e.target.value)}
                className="w-full border rounded-lg px-4 py-3"
                placeholder="VD: Sedan"
                required
              />
            </div>

            <div>
              <p className="font-medium">Hộp số</p>
              <input
                value={transmission}
                onChange={(e) => setTransmission(e.target.value)}
                className="w-full border rounded-lg px-4 py-3"
                placeholder="Tự động / Số sàn"
                required
              />
            </div>

            <div>
              <p className="font-medium">Nhiên liệu</p>
              <input
                value={fuel}
                onChange={(e) => setFuel(e.target.value)}
                className="w-full border rounded-lg px-4 py-3"
                placeholder="Xăng / Dầu"
                required
              />
            </div>

            <div>
              <p className="font-medium">Số chỗ</p>
              <input
                value={seats}
                onChange={(e) => setSeats(e.target.value)}
                className="w-full border rounded-lg px-4 py-3"
                type="number"
                placeholder="VD: 5"
                required
              />
            </div>

          </div>

          {/* SUBMIT BUTTON */}
          <div className="col-span-1 lg:col-span-2 flex justify-center mt-4">
            <button
              type="submit"
              className="bg-blue-600 px-10 py-3 text-white rounded-full text-lg shadow hover:bg-blue-700"
            >
              {isEditMode ? "Lưu thay đổi" : "Thêm xe"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default AddOrEditCar;
