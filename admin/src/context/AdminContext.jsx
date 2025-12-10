/* eslint-disable react/prop-types */
import axios from "axios";
import { createContext, useState } from "react";
import { toast } from "react-toastify";

export const AdminContext = createContext();

const AdminContextProvider = (props) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [aToken, setAToken] = useState(
    localStorage.getItem("aToken") ? localStorage.getItem("aToken") : ""
  );

  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [dashData, setDashData] = useState(false);
  const [cars, setCars] = useState([]);

  // Getting all Doctors data from Database using API
  const getAllDoctors = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/admin/all-doctors", {
        headers: { aToken },
      });
      if (data.success) {
        setDoctors(data.doctors);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Function to change doctor availablity using API
  const changeAvailability = async (docId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/admin/change-availability",
        { docId },
        { headers: { aToken } }
      );
      if (data.success) {
        toast.success(data.message);
        getAllDoctors();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  // Getting all appointment data from Database using API
  const getAllAppointments = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/admin/appointments", {
        headers: { aToken },
      });
      if (data.success) {
        setAppointments(data.appointments.reverse());
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
      console.log(error);
    }
  };

  // Function to cancel appointment using API
  const cancelAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/admin/cancel-appointment",
        { appointmentId },
        { headers: { aToken } }
      );

      if (data.success) {
        toast.success(data.message);
        getAllAppointments();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
      console.log(error);
    }
  };

  // Getting Admin Dashboard data from Database using API
  const getDashData = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/admin/dashboard", {
        headers: { aToken },
      });

      if (data.success) {
        setDashData(data.dashData);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  /* ======================================================
     PHẦN MỚI: QUẢN LÝ ĐẶT LỊCH XE (BOOKINGS)
  ====================================================== */

  const [bookings, setBookings] = useState([]);

  //  Lấy toàn bộ danh sách đặt lịch
  const getAllBookings = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/bookings/all", {
        headers: { aToken },
      });
      if (data.success) {
        setBookings(data.data || data.bookings);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error(" Lỗi khi lấy danh sách đặt lịch:", error);
      toast.error(error.message);
    }
  };

  //  Cập nhật trạng thái lịch hẹn (Admin duyệt)
  const updateBookingStatus = async (bookingId, status) => {
    try {
      const { data } = await axios.put(
        `${backendUrl}/api/admin/bookings/${bookingId}/status`,
        { status },
        { headers: { atoken: aToken } }
      );
      if (data.success) {
        toast.success("Cập nhật trạng thái thành công!");
        getAllBookings(); // reload lại danh sách
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Lỗi cập nhật trạng thái:", error);
      toast.error(error.message);
    }
  };
  // Xóa lịch hẹn
  const deleteBooking = async (bookingId) => {
    try {
      const { data } = await axios.delete(
        backendUrl + `/api/bookings/${bookingId}`,
        { headers: { aToken } }
      );
      if (data.success) {
        toast.success("Đã xóa lịch hẹn");
        setBookings((prev) => prev.filter((b) => b._id !== bookingId));
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error(" Lỗi khi xóa đặt lịch:", error);
      toast.error(error.message);
    }
  };
  // Cập nhật trạng thái lịch hẹn
  // ======================================================
 // =================== CARS ===================
  const getCars = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/admin/cars`, { headers: { atoken: aToken } });
      if (data.success) setCars(data.cars);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const addCar = async (formData) => {
    try {
      const { data } = await axios.post(`${backendUrl}/api/admin/cars/add`, formData, {
        headers: { atoken: aToken, "Content-Type": "multipart/form-data" },
      });
      if (data.success) {
        toast.success("Thêm xe thành công!");
        getCars();
      } else toast.error(data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const updateCar = async (id, formData) => {
    try {
      const { data } = await axios.put(`${backendUrl}/api/admin/cars/${id}`, formData, { headers: { atoken: aToken } });
      if (data.success) {
        toast.success("Cập nhật xe thành công!");
        getCars();
      } else toast.error(data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const deleteCar = async (id) => {
    try {
      const { data } = await axios.delete(`${backendUrl}/api/admin/cars/${id}`, { headers: { atoken: aToken } });
      if (data.success) {
        toast.success("Xóa xe thành công!");
        setCars(prev => prev.filter(c => c._id !== id));
      } else toast.error(data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const value = {
    aToken,
    setAToken,
    doctors,
    getAllDoctors,
    changeAvailability,
    appointments,
    getAllAppointments,
    getDashData,
    cancelAppointment,
    dashData,
    getCars,
    addCar,
    deleteCar,
    updateCar,


    //  Thêm vào context
    cars,
    bookings,
    getAllBookings,
    updateBookingStatus,
    deleteBooking,
  };

  return (
    <AdminContext.Provider value={value}>
      {props.children}
    </AdminContext.Provider>
  );
};

export default AdminContextProvider;
