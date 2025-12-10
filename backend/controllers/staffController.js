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

/* ADMIN ZONE */

/* 6. ADD STAFF */
const addStaff = async (req, res) => {
  try {
    const data = req.body;

    // Upload ảnh nếu có
    if (req.file) {
      const uploadResult = await cloudinary.uploader.upload(req.file.path, {
        folder: "staffs",
      });
      data.image = uploadResult.secure_url;
    }

    // Hash password
    data.password = await bcrypt.hash(data.password, 10);

    const staff = await Staff.create(data);

    res.json({
      success: true,
      message: "Thêm nhân viên thành công",
      staff,
    });
  } catch (error) {
    console.log("❌ addStaff:", error);
    res.json({ success: false, message: error.message });
  }
};

/* 7. LIST STAFF */
const listStaff = async (req, res) => {
  try {
    const staff = await Staff.find().sort({ createdAt: -1 });
    res.json({ success: true, staff });
  } catch (error) {
    console.log("❌ listStaff:", error);
    res.json({ success: false, message: error.message });
  }
};

/* 8. UPDATE STAFF */
const updateStaff = async (req, res) => {
  try {
    // Frontend gửi staffId trong body (formData), không phải params
    const { staffId, name, age, gender, phone, email, password, specialty, experience, address, description } = req.body;
    const imageFile = req.file;

    if (!staffId) {
      return res.json({ success: false, message: "Thiếu ID nhân viên" });
    }

    // Tạo object dữ liệu update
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

    // Nếu có mật khẩu mới thì hash lại, nếu rỗng thì bỏ qua
    if (password && password.length > 0) {
        updateData.password = await bcrypt.hash(password, 10);
    }

    // Nếu có upload ảnh mới thì xử lý
    if (imageFile) {
      const uploadResult = await cloudinary.uploader.upload(imageFile.path, {
        folder: "staffs",
      });
      updateData.image = uploadResult.secure_url;
    }

    // Tìm và update theo ID
    const updated = await Staff.findByIdAndUpdate(staffId, updateData, { new: true });

    if (!updated) {
        return res.json({ success: false, message: "Không tìm thấy nhân viên" });
    }

    res.json({ success: true, message: "Cập nhật nhân viên thành công", staff: updated });

  } catch (error) {
    console.log("❌ updateStaff:", error);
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

/* ======================================================
   PHẦN MỚI THÊM VÀO (DÀNH CHO DASHBOARD)
   ====================================================== */

/* 10. STAFF DASHBOARD DATA */
const staffDashboard = async (req, res) => {
    try {
        // req.staffId lấy từ middleware authStaff
        // Lưu ý: Middleware bạn gửi lúc nãy set req.staffId = decoded.id
        const staffId = req.staffId || req.userId; 

        // Tìm tất cả booking được gán cho staff này
        // Model bạn gửi dùng 'assignedStaffId'
        const appointments = await Booking.find({ assignedStaffId: staffId })
                                          .populate('userId', 'image'); // Populate để lấy ảnh user nếu cần

        let earnings = 0;
        
        appointments.forEach((item) => {
            // Logic tính tiền: Kiểm tra trạng thái là 'Hoàn thành'
            if (item.status === 'Hoàn thành' || item.status === 'Completed') {
                earnings += 500000; // Giả sử giá trị 500k
            }
        });

        const dashData = {
            earnings,
            appointments: appointments.length,
            latestAppointments: appointments.reverse().slice(0, 5) // 5 cái mới nhất
        };

        res.json({ success: true, dashData, latestAppointments: dashData.latestAppointments });

    } catch (error) {
        console.log(" staffDashboard:", error);
        res.json({ success: false, message: error.message });
    }
};

/* 11. COMPLETE JOB (Dùng cho nút "Xong việc" ở Dashboard) */
const completeJob = async (req, res) => {
    try {
        const { appointmentId } = req.body;

        // Cập nhật trạng thái thành chuỗi "Hoàn thành" để khớp với logic Dashboard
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
    // req.userId lấy từ token (middleware authStaff) -> Đảm bảo chỉ sửa được chính mình
    const staffId = req.userId; 
    
    const { name, phone, address, gender, age, description } = req.body;
    const imageFile = req.file;

    if (!name || !phone || !gender || !age) {
        return res.json({ success: false, message: "Vui lòng điền đủ thông tin cơ bản" });
    }

    const updateData = {
        name, phone, address, gender, age, description
    };

    // Nếu có upload ảnh mới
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