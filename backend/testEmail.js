import dotenv from "dotenv";
import sendEmail from "./utils/sendEmail.js";

dotenv.config();

(async () => {
  console.log("🧪 Bắt đầu test gửi mail...");
  await sendEmail(
    "vothanhdat04122004@gmail.com",
    "Test Gửi Gmail",
    "<h3>Xin chào Thành Đạt 👋</h3><p>Đây là email test từ NodeJS.</p>"
  );
})();
