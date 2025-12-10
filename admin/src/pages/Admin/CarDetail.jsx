import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AppContext } from "../context/AppContext";
import { useParams } from "react-router-dom";

const CarDetail = () => {
  const { backendUrl } = useContext(AppContext);
  const { id } = useParams();

  const [car, setCar] = useState(null);

  const fetchCar = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/cars/${id}`);

      if (data.success) setCar(data.car);
    } catch (err) {
      console.error("Lỗi chi tiết xe:", err);
    }
  };

  useEffect(() => {
    fetchCar();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (!car) return <p className="text-center mt-10">Đang tải...</p>;

  return (
    <div className="w-full px-4 py-10 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Ảnh */}
        <img
          src={car.image}
          alt={car.name}
          className="w-full rounded-lg shadow object-cover"
        />

        {/* Thông tin */}
        <div>
          <h1 className="text-4xl font-bold">{car.name}</h1>
          <p className="text-gray-500 text-lg">{car.brand}</p>

          <p className="text-3xl text-red-600 font-bold mt-4">
            {car.price.toLocaleString()} VND
          </p>

          <div className="mt-6 space-y-2 text-gray-700 text-lg">
            <p><b>Danh mục:</b> {car.category}</p>
            <p><b>Năm sản xuất:</b> {car.year}</p>
            <p><b>Số chỗ:</b> {car.seats}</p>
            <p><b>Kiểu dáng:</b> {car.style}</p>
            <p><b>Nhiên liệu:</b> {car.fuel}</p>
          </div>

          <p className="mt-6 text-gray-700 whitespace-pre-line">
            {car.description}
          </p>

          <button className="bg-primary text-white px-8 py-3 rounded-full mt-8 text-lg">
            Liên hệ tư vấn
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarDetail;
