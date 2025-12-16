import { useContext, useEffect, useState } from "react";
import { AdminContext } from "../../context/AdminContext";
import { BookingAdminContext } from "../../context/BookingAdminContext";
import { assets } from "../../assets/assets";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, Legend 
} from 'recharts';
import { CheckCircle, Calendar, Users, Briefcase } from "lucide-react";

const Dashboard = () => {
  const { aToken, getDashData, dashData } = useContext(AdminContext);
  const { appointments = [] } = useContext(BookingAdminContext);

  // eslint-disable-next-line no-unused-vars
  const [timeView, setTimeView] = useState("month");
  const [bookingChartData, setBookingChartData] = useState([]);

  useEffect(() => {
    if (aToken) {
      getDashData();
    }

  }, [aToken, getDashData]);
  const stats = {
    total: appointments.length,
    pending: appointments.filter((a) => a.status === "Chờ xác nhận").length,
    confirmed: appointments.filter((a) => a.status === "Đã xác nhận").length,
    completed: appointments.filter((a) => a.status === "Hoàn thành").length,
  };

  useEffect(() => {
    if (dashData?.bookingTimeline) {
      const rawData = dashData.bookingTimeline[timeView] || [];
      const formattedData = rawData.map(item => ({
        name: item._id,
        bookings: item.count
      }));
      setBookingChartData(formattedData);
    }
  }, [dashData, timeView]);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];
  return (
    <div className="m-5 min-h-screen bg-gray-50 p-4">
      <h2 className="text-2xl font-bold mb-5 text-gray-800">Tổng quan hệ thống</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-blue-500 hover:shadow-md transition-all flex items-center gap-4">
          <img src={assets.car_icon} alt="" className="w-10 h-10 opacity-80" />
          <div>
            <p className="text-2xl font-bold text-gray-700">{dashData?.counts?.cars || 0}</p>
            <p className="text-xs text-gray-500 uppercase font-semibold">Tổng xe</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-yellow-500 hover:shadow-md transition-all flex items-center gap-4">
          <Calendar className="w-10 h-10 text-yellow-500 opacity-80" />
          <div>
            <p className="text-2xl font-bold text-gray-700">{dashData?.counts?.bookings || 0}</p>
            <p className="text-xs text-gray-500 uppercase font-semibold">Lịch hẹn</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-green-500 hover:shadow-md transition-all flex items-center gap-4">
          <CheckCircle className="w-10 h-10 text-green-500 opacity-80" />
          <div>
            <p className="text-2xl font-bold text-gray-700">{stats.completed}</p>
            <p className="text-xs text-gray-500 uppercase font-semibold">Hoàn thành</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-orange-500 hover:shadow-md transition-all flex items-center gap-4">
          <Users className="w-10 h-10 text-orange-500 opacity-80" />
          <div>
            <p className="text-2xl font-bold text-gray-700">{dashData?.counts?.staff || 0}</p>
            <p className="text-xs text-gray-500 uppercase font-semibold">Kỹ thuật viên</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-purple-500 hover:shadow-md transition-all flex items-center gap-4">
          <Briefcase className="w-10 h-10 text-purple-500 opacity-80" />
          <div>
            <p className="text-2xl font-bold text-gray-700">{dashData?.counts?.consultants || 0}</p>
            <p className="text-xs text-gray-500 uppercase font-semibold">Tư vấn viên</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-lg">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={bookingChartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip />
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <Area type="monotone" dataKey="bookings" stroke="#8884d8" fillOpacity={1} fill="url(#colorBookings)" name="Số lượng" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center justify-center">
          <h3 className="text-lg font-bold text-gray-700 mb-4 w-full text-left">Trạng thái Nhân viên</h3>
          <div className="h-[250px] w-full relative">
            {dashData?.staffStatusData && dashData.staffStatusData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={dashData.staffStatusData}
                    cx="50%" cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    fill="#8884d8"
                    paddingAngle={5}
                    dataKey="count"
                    nameKey="_id"
                  >
                    {dashData.staffStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-center text-gray-400 mt-20">Chưa có dữ liệu nhân viên</p>
            )}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none pb-8">
              <p className="text-2xl font-bold text-gray-700">{dashData?.counts?.staff || 0}</p>
              <p className="text-xs text-gray-500">Tổng</p>
            </div>
          </div>
        </div>

      </div>
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-lg font-bold mb-4 text-gray-700">Giá Niêm Yết Các Dòng Xe</h2>
        {dashData?.carChartData && dashData.carChartData.length > 0 ? (
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={dashData.carChartData}
                margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="name"
                  angle={-45}
                  textAnchor="end"
                  interval={0}
                  height={80}
                  tick={{ fontSize: 11 }}
                />
                <YAxis
                  tickFormatter={(value) => `${value / 1000000}tr`}
                />
                <Tooltip
                  formatter={(value) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value)}
                  cursor={{ fill: '#f3f4f6' }}
                />
                <Bar dataKey="price" name="Giá xe" fill="#EB0A1E" barSize={30} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="text-center text-gray-500">Đang tải biểu đồ...</p>
        )}
      </div>

    </div>
  );
};

export default Dashboard;