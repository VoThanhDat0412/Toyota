import jwt from "jsonwebtoken";

const authStaff = (req, res, next) => {
  try {
    // Nhận token từ FE
    const token = req.headers.ntoken || req.headers.nToken;

    console.log("TOKEN FE GỬI:", token);

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Không có quyền truy cập. Vui lòng đăng nhập lại.",
      });
    }

    // Giải mã token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Gán cả hai — để backend cũ và mới đều chạy được
    req.userId = decoded.id;     // Backend hiện tại đang dùng
    req.staffId = decoded.id;    // Để dùng về sau

    next();

  } catch (error) {
    console.log("Lỗi xác thực staff:", error.message);

    return res.status(401).json({
      success: false,
      message: "Token không hợp lệ hoặc đã hết hạn.",
    });
  }
};

export default authStaff;
