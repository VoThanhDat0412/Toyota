import Booking from "../models/bookingModel.js";
import sendEmail from "../utils/sendEmail.js";
import Staff from "../models/staffModel.js";

/* 1. USER ĐẶT LỊCH (ĐÃ TÍCH HỢP AUTO-ASSIGN STAFF) */
export const createBooking = async (req, res) => {
  try {
    const userId = req.user?.id || req.body.userId;

    const {
      serviceType,
      licensePlate,
      fullName,
      phone,
      email,
      province,
      dealer,
      date,
    } = req.body;

    // Kiểm tra dữ liệu
    if (!userId || !serviceType || !licensePlate || !fullName || !phone || !province || !dealer || !date) {
      return res.status(400).json({
        success: false,
        message: "Thiếu thông tin bắt buộc!",
      });
    }

    // --- 🤖 LOGIC TỰ ĐỘNG PHÂN CÔNG (AUTO-ASSIGN) ---
    // 1. Tìm nhân viên có 'specialty' trùng với 'serviceType'
    // 2. Điều kiện 'currentJobs < 2' (để không giao cho người đang bận)
    // 3. Sắp xếp người ít việc nhất lên đầu (currentJobs: 1)
    const availableStaff = await Staff.findOne({
        specialty: serviceType, 
        currentJobs: { $lt: 2 } 
    }).sort({ currentJobs: 1 });

    let assignedStaffId = null;
    let bookingStatus = "Đang xử lý"; // Mặc định nếu không có thợ

    if (availableStaff) {
        // Nếu tìm được thợ:
        assignedStaffId = availableStaff._id;
        bookingStatus = "Đã xác nhận"; // Chuyển trạng thái ngay lập tức

        // Tăng số lượng việc đang làm của thợ đó lên 1
        await Staff.findByIdAndUpdate(availableStaff._id, { 
            $inc: { currentJobs: 1 } 
        });
    }
    // -----------------------------------------------

    // Tạo booking
    const booking = await Booking.create({
      userId,
      serviceType,
      licensePlate,
      fullName,
      phone,
      email,
      province,
      dealer,
      date,
      status: bookingStatus, // Trạng thái cập nhật theo việc có thợ hay không
      assignedStaffId: assignedStaffId, // Lưu ID thợ vào đây
    });

    // --- GỬI EMAIL THÔNG BÁO ---

    // 1. Gửi cho Khách hàng
    try {
      if (email) {
        let emailBody = `<p>Xin chào ${fullName},</p>
                         <p>Bạn đã đặt lịch <b>${serviceType}</b> vào lúc <b>${new Date(date).toLocaleString("vi-VN")}</b> tại <b>${dealer}</b>, <b>${province}</b>.</p>`;
        
        if (availableStaff) {
            emailBody += `<p>✅ Chúng tôi đã sắp xếp nhân viên <b>${availableStaff.name}</b> tiếp nhận xe của bạn.</p>`;
        } else {
            emailBody += `<p>⏳ Hệ thống đang sắp xếp nhân viên và sẽ thông báo lại sau.</p>`;
        }

        await sendEmail(email, "Xác nhận đặt lịch - Toyota", emailBody);
      }
    } catch (notifyErr) {
      console.warn("⚠️ Gửi thông báo khách thất bại:", notifyErr.message);
    }

    // 2. Gửi thông báo cho STAFF (Nếu có người nhận)
    if (availableStaff && availableStaff.email) {
      try {
        await sendEmail(
          availableStaff.email,
          "🔔 Bạn có công việc mới!",
          `<p>Xin chào ${availableStaff.name},</p>
           <p>Hệ thống vừa phân công cho bạn công việc: <b>${serviceType}</b>.</p>
           <p>Khách: ${fullName} — ${phone}</p>
           <p>Biển số: ${licensePlate}</p>
           <p>Thời gian: ${new Date(date).toLocaleString("vi-VN")}</p>`
        );
      } catch (notifyErr) {
        console.warn("⚠️ Email staff thất bại:", notifyErr.message);
      }
    }

    res.json({
      success: true,
      message: availableStaff ? "Đặt lịch thành công (Đã có nhân viên nhận)" : "Đặt lịch thành công (Đang chờ xếp nhân viên)",
      booking,
    });

  } catch (err) {
    console.error("❌ Lỗi trong createBooking:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

/* 2. ADMIN XEM TOÀN BỘ LỊCH HẸN */
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json({ success: true, data: bookings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* 3. USER XEM DANH SÁCH LỊCH CỦA MÌNH */
export const getBookings = async (req, res) => {
  try {
    const userId = req.user?.id || req.body.userId;
    const bookings = await Booking.find({ userId }).sort({ createdAt: -1 });
    res.json({ success: true, data: bookings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* 4. XÓA LỊCH HẸN */
export const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking)
      return res
        .status(404)
        .json({ success: false, message: "Không tìm thấy lịch hẹn" });
    
    // 🔥 Bổ sung: Nếu xóa lịch thì giảm việc cho nhân viên (nếu đã gán)
    if (booking.assignedStaffId && booking.status !== "Hoàn thành") {
        await Staff.findByIdAndUpdate(booking.assignedStaffId, { $inc: { currentJobs: -1 } });
    }

    res.json({ success: true, message: "Đã xóa lịch hẹn" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* 5. CẬP NHẬT THÔNG TIN LỊCH HẸN */
export const updateBooking = async (req, res) => {
  try {
    const updated = await Booking.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json({ success: true, booking: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* 6. CẬP NHẬT TRẠNG THÁI (Admin) */
export const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const booking = await Booking.findById(id);
    if (!booking)
      return res
        .status(404)
        .json({ success: false, message: "Không tìm thấy lịch hẹn" });

    booking.status = status;
    await booking.save();

    if (status === "Hoàn tất" || status === "Hoàn thành") {
      try {
        if (booking.email) {
          await sendEmail(
            booking.email,
            "Dịch vụ hoàn tất - Toyota",
            `<p>Xin chào ${booking.fullName},</p>
             <p>Dịch vụ <b>${booking.serviceType}</b> của bạn đã hoàn tất.</p>
             <p>Cảm ơn bạn đã tin tưởng Toyota!</p>`
          );
        }
      } catch (notifyErr) {
        console.warn("⚠️ Gửi thông báo hoàn tất thất bại:", notifyErr.message);
      }
    }

    res.json({
      success: true,
      message: "Cập nhật trạng thái thành công",
      data: booking,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};