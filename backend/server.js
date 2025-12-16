import express from "express";
import cors from "cors";
import 'dotenv/config';
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";
import userRouter from "./routes/userRoute.js";
import adminRouter from "./routes/adminRoute.js";
import reviewRouter from "./routes/reviewRoutes.js";
import serviceRoutes from "./routes/serviceRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import adminCarRoutes from "./routes/adminCarRoutes.js"; 
import carRoutes from "./routes/carRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import consultantRoutes from "./routes/consultantRoutes.js";
import staffRoutes from  "./routes/staffRoutes.js"

const app = express();
const port = process.env.PORT || 4000;

connectDB();
connectCloudinary();

app.use(express.json());
app.use(cors());

app.use("/api/user", userRouter);
app.use("/api/admin", adminRouter);
app.use("/api/review", reviewRouter);
app.use("/api/service", serviceRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/admin/cars", adminCarRoutes); 
app.use("/api/cars", carRoutes);
app.use("/api/consultants", consultantRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/staff", staffRoutes);

app.use("/uploads", express.static("uploads"));

app.get("/", (req, res) => {
  res.send("API Working Thanh Dat");
});

app.listen(port, () => console.log(`Server started on PORT:${port}`));
