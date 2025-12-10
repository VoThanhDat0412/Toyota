/* eslint-disable react/prop-types */
import { createContext, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios"; // 1. IMPORT AXIOS

export const BookingAdminContext = createContext();

export default function BookingAdminContextProvider({ children }) {
  const backendUrl = import.meta.env.VITE_BACKEND_URL; // 2. KHAI BÁO BIẾN NÀY ĐỂ DÙNG CHUNG

  const [aToken, setAToken] = useState(localStorage.getItem("aToken") || "");
  const [appointments, setAppointments] = useState([]);
  const [dashData, setDashData] = useState({});
  const [allStaff, setAllStaff] = useState([]); // State cho nhân viên

  // --- CÁC HÀM CŨ (Đã sửa để dùng backendUrl cho gọn) ---
  const getAllAppointments = async () => {
    try {
      // Dùng axios luôn cho đồng bộ hoặc giữ fetch cũng được, ở đây mình giữ fetch của bạn
      const res = await fetch(`${backendUrl}/api/admin/bookings`, {
        headers: { atoken: aToken },
      });

      const data = await res.json();

      if (data.success) {
        setAppointments(data.bookings || []);
      } else {
        toast.error(data.message || "Không thể tải lịch hẹn");
      }
    } catch (err) {
      console.error(err);
      toast.error("Lỗi khi tải danh sách đặt lịch");
    }
  };

  const getDashData = async () => {
    try {
      const res = await fetch(`${backendUrl}/api/admin/dashboard`, {
        headers: { atoken: aToken },
      });

      const data = await res.json();
      if (data.success) {
        setDashData(data.data || {});
      }
    } catch (err) {
      console.error("Lỗi dashboard:", err);
    }
  };

  const cancelAppointment = async (id) => {
    try {
      const res = await fetch(`${backendUrl}/api/admin/delete-booking/${id}`, {
        method: "DELETE",
        headers: { atoken: aToken },
      });

      const data = await res.json();

      if (data.success) {
        toast.success("Đã xóa lịch hẹn!");
        getAllAppointments();
      } else {
        toast.error(data.message || "Xóa thất bại!");
      }
    } catch (err) {
      console.error("Lỗi khi xóa lịch hẹn:", err);
      toast.error("Không thể xóa lịch hẹn!");
    }
  };

  // --- CÁC HÀM MỚI (Dùng Axios) ---

  // 1. Hàm lấy tất cả nhân viên
  const getAllStaff = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/admin/list`, {
        headers: { atoken: aToken },
      });
      if (data.success) {
        setAllStaff(data.staff);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // 2. Hàm gọi API gán việc
  const assignStaff = async (bookingId, staffId) => {
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/admin/assign-staff`, // Lưu ý: Endpoint này phải khớp với route admin bạn đã tạo
        { bookingId, staffId },
        { headers: { atoken: aToken } }
      );
      if (data.success) {
        toast.success(data.message);
        getAllAppointments(); // Load lại lịch để thấy trạng thái thay đổi
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <BookingAdminContext.Provider
      value={{
        aToken,
        setAToken,
        appointments,
        getAllAppointments,
        cancelAppointment,
        dashData,
        getDashData,
        allStaff,
        getAllStaff,
        assignStaff,
      }}
    >
      {children}
    </BookingAdminContext.Provider>
  );
}