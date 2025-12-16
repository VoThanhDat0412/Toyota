import jwt from "jsonwebtoken";

const authStaff = (req, res, next) => {
  try {
    const token = req.headers.ntoken || req.headers.nToken;
    console.log("TOKEN FE GỬI:", token);
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Không có quyền truy cập. Vui lòng đăng nhập lại.",
      });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;    
    req.staffId = decoded.id;   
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
