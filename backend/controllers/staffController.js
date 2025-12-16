import Staff from "../models/staffModel.js";
import Booking from "../models/bookingModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import sendEmail from "../utils/sendEmail.js";
import { v2 as cloudinary } from "cloudinary";

/* STAFF LOGIN */
const loginStaff = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.json({ success: false, message: "Thiếu email hoặc mật khẩu" });

    const staff = await Staff.findOne({ email });
    if (!staff)
      return res.json({ success: false, message: "Email không tồn tại" });

    const isMatch = await bcrypt.compare(password, staff.password);
    if (!isMatch)
      return res.json({ success: false, message: "Sai mật khẩu" });

    const token = jwt.sign({ id: staff._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({
      success: true,
      message: "Đăng nhập thành công",
      ntoken: token,
      staff,
    });
  } catch (error) {
    console.log(" loginStaff:", error);
    res.json({ success: false, message: error.message });
  }
};

/* STAFF JOB LIST */
const getStaffJobs = async (req, res) => {
  try {
    const staffId = req.userId;
    const jobs = await Booking.find({ assignedStaffId: staffId }).sort({
      createdAt: -1,
    });

    res.json({ success: true, jobs });
  } catch (error) {
    console.log(" getStaffJobs:", error);
    res.json({ success: false, message: error.message });
  }
};

/* STAFF UPDATE JOB STATUS (Cũ - Giữ nguyên) */
const updateStaffJob = async (req, res) => {
  try {
    const { bookingId, status } = req.body;

    if (!bookingId || !status) {
      return res.json({
        success: false,
        message: "Thiếu bookingId hoặc status",
      });
    }

    const updated = await Booking.findByIdAndUpdate(
      bookingId,
      { status },
      { new: true }
    );

    if (!updated) {
      return res.json({
        success: false,
        message: "Không tìm thấy lịch hẹn",
      });
    }

    if (status === "done") {
      await Staff.findByIdAndUpdate(req.userId, {
        $inc: { currentJobs: -1 },
      });
    }

    res.json({
      success: true,
      message: "Cập nhật trạng thái thành công",
      booking: updated,
    });
  } catch (error) {
    console.log(" updateStaffJob:", error);
    res.json({ success: false, message: error.message });
  }
};

/* STAFF PROFILE */
const getStaffProfile = async (req, res) => {
  try {
    const staff = await Staff.findById(req.userId).select("-password");

    if (!staff) {
      return res.json({
        success: false,
        message: "Không tìm thấy nhân viên",
      });
    }

    res.json({ success: true, staff });
  } catch (error) {
    console.log(" getStaffProfile:", error);
    res.json({ success: false, message: error.message });
  }
};

/* SEND EMAIL JOB DONE */
const notifyCustomerDone = async (req, res) => {
  try {
    const { bookingId } = req.body;

    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.json({
        success: false,
        message: "Không tìm thấy booking",
      });
    }

    if (booking.email) {
      const html = `
        <h3>Xin chào ${booking.fullName},</h3>
        <p>Xe của bạn đã hoàn tất dịch vụ: <b>${booking.serviceType}</b></p>
        <p>Biển số: ${booking.licensePlate}</p>
        <p>Cảm ơn bạn đã sử dụng dịch vụ tại Toyota Đông Sài Gòn!</p>
      `;

      await sendEmail(booking.email, "Xe của bạn đã hoàn tất!", html);
    }

    res.json({ success: true, message: "Đã gửi email thông báo" });
  } catch (error) {
    console.log(" notifyCustomerDone:", error);
    res.json({ success: false, message: error.message });
  }
};

/* 6. ADD STAFF */
const addStaff = async (req, res) => {
  try {
    const data = req.body;
    if (req.file) {
      const uploadResult = await cloudinary.uploader.upload(req.file.path, {
        folder: "staffs",
      });
      data.image = uploadResult.secure_url;
    }
    data.password = await bcrypt.hash(data.password, 10);

    const staff = await Staff.create(data);

    res.json({
      success: true,
      message: "Thêm nhân viên thành công",
      staff,
    });
  } catch (error) {
    console.log(" addStaff:", error);
    res.json({ success: false, message: error.message });
  }
};

/* 7. LIST STAFF */
const listStaff = async (req, res) => {
  try {
    const staff = await Staff.find().sort({ createdAt: -1 });
    res.json({ success: true, staff });
  } catch (error) {
    console.log(" listStaff:", error);
    res.json({ success: false, message: error.message });
  }
};

/* 8. UPDATE STAFF */
const updateStaff = async (req, res) => {
  try {
    const { id, name, age, gender, phone, email, password, specialty, experience, address, description } = req.body;
    const imageFile = req.file;

    if (!id) {
      return res.json({ success: false, message: "Thiếu ID nhân viên" });
    }

    const updateData = {
      name,
      age,
      gender,
      phone,
      email,
      specialty,
      experience,
      address,
      description
    };
    if (password && password.length > 0) {
        const salt = await bcrypt.genSalt(10);
        updateData.password = await bcrypt.hash(password, salt);
    }
    if (imageFile) {
      const uploadResult = await cloudinary.uploader.upload(imageFile.path, {
        resource_type: 'image',
        folder: "staffs",
      });
      updateData.image = uploadResult.secure_url;
    }
    const updated = await Staff.findByIdAndUpdate(id, updateData, { new: true });
    if (!updated) {
        return res.json({ success: false, message: "Không tìm thấy nhân viên" });
    }
    res.json({ success: true, message: "Cập nhật nhân viên thành công", staff: updated });
  } catch (error) {
    console.log(" updateStaff Error:", error);
    res.json({ success: false, message: error.message });
  }
};
/* 9. DELETE STAFF */
const deleteStaff = async (req, res) => {
  try {
    const deleted = await Staff.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.json({
        success: false,
        message: "Không tìm thấy nhân viên",
      });
    }

    res.json({ success: true, message: "Xóa nhân viên thành công" });
  } catch (error) {
    console.log(" deleteStaff:", error);
    res.json({ success: false, message: error.message });
  }
};


/* 10. STAFF DASHBOARD DATA */
const staffDashboard = async (req, res) => {
    try {
        const staffId = req.staffId || req.userId; 

        // 1. TÌM VÀ LỌC CÔNG VIỆC
        const appointments = await Booking.find({ assignedStaffId: staffId })
                                         .sort({ createdAt: -1 })
                                         .populate('userId', 'image'); 

        let earnings = 0;
        
        appointments.forEach((item) => {
            if (item.status === 'Hoàn thành' || item.status === 'Completed') {
                earnings += 500000; // Giả sử 500k/việc
            }
        });

        // 2. BỔ SUNG: THỐNG KÊ CÔNG VIỆC THEO TRẠNG THÁI (BIỂU ĐỒ)
        const jobStatusStats = appointments.reduce((acc, job) => {
            const status = job.status || 'Khác';
            acc[status] = (acc[status] || 0) + 1;
            return acc;
        }, {});
        const jobStatusChartData = Object.keys(jobStatusStats).map(status => ({
            name: status,
            count: jobStatusStats[status]
        }));
        // 3. BỔ SUNG: THỐNG KÊ THEO LOẠI DỊCH VỤ
        const serviceTypeStats = await Booking.aggregate([
            { $match: { assignedStaffId: staffId } },
            {
                $group: {
                    _id: "$serviceType",
                    count: { $sum: 1 } 
                }
            },
            { $sort: { count: -1 } }
        ]);

        // 4. TỔNG HỢP DỮ LIỆU DASHBOARD
        const dashData = {
            earnings: earnings,
            totalJobs: appointments.length,
            counts: {
                total: appointments.length,
                pending: jobStatusStats['Chờ xác nhận'] || 0,
                confirmed: jobStatusStats['Đã xác nhận'] || 0,
                completed: jobStatusStats['Hoàn thành'] || 0,
                canceled: jobStatusStats['Hủy'] || 0,
            },
            jobStatusChartData: jobStatusChartData, 
            serviceTypeStats: serviceTypeStats, 
            latestAppointments: appointments.slice(0, 5)
        };
        res.json({ success: true, dashData, latestAppointments: dashData.latestAppointments });

    } catch (error) {
        console.error("staffDashboard Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

/* 11. COMPLETE JOB (Dùng cho nút "Xong việc" ở Dashboard) */
const completeJob = async (req, res) => {
    try {
        const { appointmentId } = req.body;
        const updated = await Booking.findByIdAndUpdate(
            appointmentId,
            { status: 'Hoàn thành' }, 
            { new: true }
        );

        if (updated) {
            res.json({ success: true, message: "Đã hoàn thành công việc!" });
        } else {
            res.json({ success: false, message: "Không tìm thấy công việc" });
        }
    } catch (error) {
        console.log(" completeJob:", error);
        res.json({ success: false, message: error.message });
    }
};
/* 12. STAFF UPDATE OWN PROFILE */
const updateStaffProfile = async (req, res) => {
  try {
    const staffId = req.userId; // Lấy từ token
    const { name, phone, address, gender, age, description } = req.body;
    const imageFile = req.file;

    if (!name || !phone || !gender || !age) {
        return res.json({ success: false, message: "Vui lòng điền đủ thông tin cơ bản" });
    }

    const updateData = { name, phone, address, gender, age, description };

    if (imageFile) {
        const uploadResult = await cloudinary.uploader.upload(imageFile.path, { 
            resource_type: "image",
            folder: "staffs"
        });
        updateData.image = uploadResult.secure_url;
    }

    await Staff.findByIdAndUpdate(staffId, updateData);
    res.json({ success: true, message: "Cập nhật hồ sơ thành công" });
  } catch (error) {
    console.log(" updateStaffProfile:", error);
    res.json({ success: false, message: error.message });
  }
};

/* EXPORT */
export {
  loginStaff,
  getStaffJobs,
  updateStaffJob,
  getStaffProfile,
  notifyCustomerDone,
  addStaff,
  listStaff,
  updateStaff,
  deleteStaff,
  
  // Export thêm 2 hàm mới
  staffDashboard,
  completeJob,
  updateStaffProfile
};