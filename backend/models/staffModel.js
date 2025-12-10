import mongoose from "mongoose";

const staffSchema = new mongoose.Schema({
  name:           { type: String, required: true, trim: true },
  image:          { type: String, default: "" },
  age:            { type: Number, min: 18, max: 70 },
  gender:         { type: String, enum: ["Nam", "Nữ"], default: "Nam" },
  phone:          { type: String, trim: true },
  email:          { type: String, trim: true, unique: true, sparse: true },
  password:       { type: String, required: true },

  // --- CẤU HÌNH TỰ ĐỘNG PHÂN CÔNG (AUTO-ASSIGN) ---
  specialty: { 
      type: String, 
      enum: ["Bảo dưỡng", "Bảo hành", "Kiểm tra"], // ⚠️ LƯU Ý: serviceType bên Booking phải gửi đúng 3 chữ này mới khớp
      required: true 
  },
  currentJobs: { 
      type: Number, 
      default: 0, 
      max: 2 // Chỉ cho phép nhận tối đa 2 việc cùng lúc
  },
  // -------------------------------------------------

  experience:     { type: Number, default: 0 },       
  address:        { type: String, trim: true },
  description:    { type: String, default: "" },      

  status:         { type: String, enum: ["Đang rảnh", "Đang làm việc", "Nghỉ phép"], default: "Đang rảnh" },

  createdAt:      { type: Date, default: Date.now }
});

export default mongoose.model("staff", staffSchema);