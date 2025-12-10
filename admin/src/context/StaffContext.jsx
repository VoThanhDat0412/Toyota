/* eslint-disable react/prop-types */
import { createContext, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const StaffContext = createContext();

const StaffContextProvider = ({ children }) => {

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [nToken, setNToken] = useState(localStorage.getItem("nToken") || "");
  console.log("--- DEBUG STAFF CONTEXT ---");
  console.log("Giá trị nToken hiện tại:", nToken);
  // --- STATE CŨ (Giữ nguyên cho List/Add) ---
  const [jobs, setJobs] = useState([]);
  const [profileData, setProfileData] = useState(null);

  // --- STATE MỚI (Thêm cho Dashboard) ---
  const [appointments, setAppointments] = useState([]); // List việc hiển thị ở Dashboard
  const [dashData, setDashData] = useState(false);      // Số liệu thống kê

  /* ===================================================
      PHẦN 1: CÁC HÀM CŨ (GIỮ NGUYÊN KHÔNG ĐỤNG VÀO)
     =================================================== */

  /* 1) Lấy công việc STAFF (Dùng cho trang List cũ) */
  const getMyJobs = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/staff/jobs`, {
        headers: { nToken },
      });
      if (data.success) {
        setJobs(data.jobs.reverse());
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      console.log(err);
      toast.error(err.message);
    }
  };

  /* 2) Lấy thông tin STAFF */
  const getProfileData = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/staff/profile`, {
        headers: { nToken },
      });
      if (data.success) {
        setProfileData(data.staff);
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      console.log(err);
      toast.error(err.message);
    }
  };

  /* 3) Cập nhật trạng thái công việc */
  const updateJobStatus = async (bookingId, status) => {
    try {
      const { data } = await axios.put(
        `${backendUrl}/api/staff/job/update`,
        { bookingId, status },
        { headers: { nToken } }
      );
      if (data.success) {
        toast.success(data.message);
        getMyJobs();
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      console.log(err);
      toast.error(err.message);
    }
  };

  /* 4) Gửi email hoàn thành */
  const notifyCustomerDone = async (bookingId) => {
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/staff/job/notify-done`,
        { bookingId },
        { headers: { nToken } }
      );
      if (data.success) {
        toast.success("Đã gửi email cho khách!");
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      console.log(err);
      toast.error(err.message);
    }
  };

  /* ===================================================
      PHẦN 2: CÁC HÀM MỚI (THÊM VÀO CHO DASHBOARD)
     =================================================== */

  /* 5) Lấy dữ liệu Dashboard (Thống kê + List việc mới) */
  const getStaffDashData = async () => {
    try {
      console.log("Đang gọi API với header:", { ntoken: nToken });
      const { data } = await axios.get(backendUrl + '/api/staff/dashboard', { headers: { ntoken: nToken } });
      if (data.success) {
        setDashData(data.dashData);
        setAppointments(data.latestAppointments);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || error.message);
    }
  };

  /* 6) Hoàn thành công việc (Nút "Xong việc" trên Dashboard) */
  const completeJob = async (appointmentId) => {
    try {
      const { data } = await axios.put(
        backendUrl + '/api/staff/complete-job',
        { appointmentId },
        { headers: { nToken } }
      );

      if (data.success) {
        toast.success(data.message);
        getStaffDashData(); // Load lại dữ liệu dashboard
        getMyJobs();        // Load lại cả dữ liệu List cũ để đồng bộ
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  }

  /* 7) Đăng xuất STAFF */
  const logoutStaff = () => {
    localStorage.removeItem("nToken");
    setNToken("");
    setProfileData(null);
    setJobs([]);
    setAppointments([]);
    setDashData(false);

    toast.success("Đã đăng xuất!");
    window.location.href = "/staff-login";
  };

  /* -------------------------------------------
     RETURN Provider (GỘP CẢ CŨ VÀ MỚI)
  ------------------------------------------- */
  const value = {
    backendUrl,
    nToken, setNToken,

    // CŨ
    jobs, getMyJobs,
    profileData, getProfileData,
    updateJobStatus,
    notifyCustomerDone,

    // MỚI
    dashData,           // Thống kê
    appointments,       // List dashboard
    getStaffDashData,   // API dashboard
    completeJob,        // Nút xong việc

    logoutStaff,
  };

  return (
    <StaffContext.Provider value={value}>
      {children}
    </StaffContext.Provider>
  );
};

export default StaffContextProvider;