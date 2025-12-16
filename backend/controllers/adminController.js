import jwt from "jsonwebtoken";
import appointmentModel from "../models/appointmentModel.js";
import bcrypt from "bcrypt";
import validator from "validator";
import { v2 as cloudinary } from "cloudinary";
import bookingModel from "../models/bookingModel.js";
import sendEmail from "../utils/sendEmail.js";
import staffModel from "../models/staffModel.js";
import carModel from "../models/carModel.js";
import consultantModel from "../models/consultantModel.js";


const loginAdmin = async (req, res) => {
  try {

    const { email, password } = req.body

    if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
      const token = jwt.sign(email + password, process.env.JWT_SECRET)
      res.json({ success: true, token })
    } else {
      res.json({ success: false, message: "Invalid credentials" })
    }

  } catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })
  }

}

const appointmentsAdmin = async (req, res) => {
  try {

    const appointments = await appointmentModel.find({})
    res.json({ success: true, appointments })

  } catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })
  }

}

const appointmentCancel = async (req, res) => {
  try {

    const { appointmentId } = req.body
    await appointmentModel.findByIdAndUpdate(appointmentId, { cancelled: true })

    res.json({ success: true, message: 'Appointment Cancelled' })

  } catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })
  }

}

const adminDashboard = async (req, res) => {
  try {
    const bookings = await bookingModel.countDocuments({});
    const staff = await staffModel.countDocuments({});
    const carsCount = await carModel.countDocuments({});
    const consultants = await consultantModel.countDocuments({});
    const successfulBookings = await bookingModel.countDocuments({ status: "Đã hoàn thành" });
    const carChartData = await carModel.find({}, 'name price');
    const staffStatusData = await staffModel.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } }
    ]);
    const bookingByMonth = await bookingModel.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m", date: "$date" } },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);
    const bookingByDay = await bookingModel.aggregate([

      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);
    const bookingByYear = await bookingModel.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: "%Y", date: "$date" } },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);


    const dashData = {
      counts: {
        bookings,
        staff,
        cars: carsCount,
        consultants,
        successfulBookings
      },
      carChartData,
      staffStatusData,
      bookingTimeline: {
        day: bookingByDay,
        month: bookingByMonth,
        year: bookingByYear
      }
    };
    res.json({ success: true, dashData });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
}
const getAllBookings = async (req, res) => {
  try {
    const bookings = await bookingModel
      .find({})
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    res.json({ success: true, bookings });
  } catch (error) {
    console.error(" Lỗi khi lấy danh sách lịch hẹn:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
const deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await bookingModel.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Không tìm thấy lịch hẹn!",
      });
    }

    res.json({ success: true, message: "Đã xóa lịch hẹn thành công!" });
  } catch (err) {
    console.error(" Lỗi khi xóa lịch hẹn:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};
const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!id || !status) {
      return res
        .status(400)
        .json({ success: false, message: "Thiếu dữ liệu!" });
    }

    const updated = await bookingModel.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!updated) {
      return res
        .status(404)
        .json({ success: false, message: "Không tìm thấy lịch hẹn!" });
    }

    // Gửi mail / sms nếu cần
    try {
      const emailHTML = `
        <h3>Xin chào ${updated.fullName},</h3>
        <p>Trạng thái lịch hẹn của bạn đã được cập nhật: <b>${updated.status}</b></p>
      `;
      if (updated.email) {
        await sendEmail(
          updated.email,
          "Cập nhật trạng thái lịch hẹn",
          emailHTML
        );
      }
    } catch (notifyErr) {
      console.error("⚠️ Lỗi khi gửi email/sms:", notifyErr.message);
    }

    res.json({
      success: true,
      message: "Cập nhật trạng thái thành công!",
      booking: updated,
    });
  } catch (error) {
    console.error(" Lỗi khi cập nhật trạng thái:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};



export {
  loginAdmin,
  appointmentsAdmin,
  appointmentCancel,

  adminDashboard,
  getAllBookings,
  deleteBooking,
  updateBookingStatus,
}