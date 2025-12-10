import contactModel from "../models/contactModel.js";

// 📩 Tạo mới liên hệ
export const createContact = async (req, res) => {
  try {
    const { name, email, phone, message, consultant } = req.body;

    if (!name || !phone) {
      return res
        .status(400)
        .json({ success: false, message: "Vui lòng nhập đủ họ tên và số điện thoại" });
    }

    const newContact = await contactModel.create({
      name,
      email,
      phone,
      message,
      consultant: consultant || null,
    });

    res.status(201).json({
      success: true,
      message: "Gửi liên hệ thành công!",
      contact: newContact,
    });
  } catch (error) {
    console.error("❌ Lỗi khi tạo liên hệ:", error);
    res.status(500).json({ success: false, message: "Lỗi server" });
  }
};

// 📋 Lấy tất cả liên hệ
export const getAllContacts = async (req, res) => {
  try {
    const contacts = await contactModel
      .find()
      .populate("consultant", "name position email phone")
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, contacts });
  } catch (error) {
    console.error("❌ Lỗi khi lấy danh sách liên hệ:", error);
    res.status(500).json({ success: false, message: "Lỗi server" });
  }
};

// 🔍 Lọc liên hệ theo tư vấn viên
export const getContactsByConsultant = async (req, res) => {
  try {
    const { consultantId } = req.params;
    const contacts = await contactModel
      .find({ consultant: consultantId })
      .populate("consultant", "name position email phone");

    res.status(200).json({ success: true, contacts });
  } catch (error) {
    console.error("❌ Lỗi khi lấy liên hệ theo tư vấn viên:", error);
    res.status(500).json({ success: false, message: "Lỗi server" });
  }
};

// ❌ Xóa liên hệ
export const deleteContact = async (req, res) => {
  try {
    const contact = await contactModel.findByIdAndDelete(req.params.id);
    if (!contact)
      return res.status(404).json({ success: false, message: "Không tìm thấy liên hệ" });

    res.status(200).json({ success: true, message: "Xóa liên hệ thành công" });
  } catch (error) {
    console.error("❌ Lỗi khi xóa liên hệ:", error);
    res.status(500).json({ success: false, message: "Lỗi server" });
  }
};
