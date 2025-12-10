import nodemailer from "nodemailer";

const sendEmail = async (to, subject, htmlContent) => {
  console.log("🟢 Bắt đầu gửi mail đến:", to);
  console.log("📨 Chủ đề:", subject);

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Test thử cấu hình có hoạt động không
    await transporter.verify();
    console.log("✅ Cấu hình SMTP hoạt động");

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to,
      subject,
      html: htmlContent,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Email đã gửi:", info.response);
    return true;
  } catch (err) {
    console.error("❌ Lỗi gửi email:", err);
    return false;
  }
};

export default sendEmail;
