import { useContext, useEffect, useState } from 'react'
import { assets } from '../../assets/assets'
import { AdminContext } from '../../context/AdminContext'
import { AppContext } from '../../context/AppContext'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { TrendingUp, Calendar, Users, Activity } from 'lucide-react'

const Dashboard = () => {
  const { aToken, getDashData, cancelAppointment, dashData } = useContext(AdminContext)
  const { slotDateFormat } = useContext(AppContext)

  // ============================
  //  BIỂU ĐỒ ĐẶT LỊCH XE Ô TÔ
  // ============================
  const [weeklyData] = useState([
    { day: 'Th 2', bookings: 10, completed: 8 },
    { day: 'Th 3', bookings: 14, completed: 12 },
    { day: 'Th 4', bookings: 20, completed: 17 },
    { day: 'Th 5', bookings: 18, completed: 14 },
    { day: 'Th 6', bookings: 24, completed: 20 },
    { day: 'Th 7', bookings: 30, completed: 25 },
    { day: 'CN',  bookings: 12, completed: 10 }
  ])

  const [carTypeData] = useState([
    { type: 'Sedan', count: 28 },
    { type: 'SUV', count: 42 },
    { type: 'Bán tải', count: 18 },
    { type: 'MPV', count: 22 },
    { type: 'Thể thao', count: 13 }
  ])

  useEffect(() => {
    if (aToken) {
      getDashData()
    }
  }, [aToken, getDashData])

  return dashData && (
    <div className='m-5'>
      
      {/* Header */}
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-gray-800'>Tổng quan đặt lịch xe</h1>
        <p className='text-gray-500 mt-1'>Theo dõi hoạt động đặt lịch xe gần đây</p>
      </div>

      {/* Cards */}
      <div className='flex flex-wrap gap-3 mb-8'>
        
        <div className='flex items-center gap-2 bg-gradient-to-br from-blue-500 to-blue-600 p-6 min-w-52 rounded-xl shadow-lg cursor-pointer hover:scale-105 transition-all'>
          <img className='w-14' src={assets.car_icon} alt="" />
          <div className='text-white'>
            <p className='text-3xl font-bold'>{dashData.cars || 18}</p>
            <p className='text-sm opacity-90'>Tổng số xe</p>
            <p className='text-xs mt-1 opacity-75'>+1 xe mới</p>
          </div>
        </div>

        <div className='flex items-center gap-2 bg-gradient-to-br from-purple-500 to-purple-600 p-6 min-w-52 rounded-xl shadow-lg cursor-pointer hover:scale-105 transition-all'>
          <img className='w-14' src={assets.calendar_icon} alt="" />
          <div className='text-white'>
            <p className='text-3xl font-bold'>{dashData.bookings || 56}</p>
            <p className='text-sm opacity-90'>Lịch đặt xe</p>
            <p className='text-xs mt-1 opacity-75'>+12 hôm nay</p>
          </div>
        </div>

        <div className='flex items-center gap-2 bg-gradient-to-br from-green-500 to-green-600 p-6 min-w-52 rounded-xl shadow-lg cursor-pointer hover:scale-105 transition-all'>
          <Users className='w-14 h-14 text-white' />
          <div className='text-white'>
            <p className='text-3xl font-bold'>{dashData.customers || 97}</p>
            <p className='text-sm opacity-90'>Khách hàng</p>
            <p className='text-xs mt-1 opacity-75'>+7 tháng này</p>
          </div>
        </div>

        <div className='flex items-center gap-2 bg-gradient-to-br from-orange-500 to-orange-600 p-6 min-w-52 rounded-xl shadow-lg cursor-pointer hover:scale-105 transition-all'>
          <Activity className='w-14 h-14 text-white' />
          <div className='text-white'>
            <p className='text-3xl font-bold'>92%</p>
            <p className='text-sm opacity-90'>Tỷ lệ hoàn thành</p>
            <p className='text-xs mt-1 opacity-75'>+3% so tuần trước</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8'>
        
        {/* Line chart */}
        <div className='lg:col-span-2 bg-white rounded-2xl shadow-xl p-6'>
          <div className='flex items-center gap-3 mb-6'>
            <div className='w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center'>
              <TrendingUp className='w-6 h-6 text-white' />
            </div>
            <div>
              <h3 className='text-xl font-bold text-gray-800'>Lịch đặt theo tuần</h3>
              <p className='text-sm text-gray-500'>Thống kê 7 ngày gần nhất</p>
            </div>
          </div>
          
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Line type="monotone" dataKey="bookings" stroke="#3b82f6" strokeWidth={3} name="Lịch đặt" />
              <Line type="monotone" dataKey="completed" stroke="#10b981" strokeWidth={3} name="Đã giao xe" />
            </LineChart>
          </ResponsiveContainer>

          <div className='grid grid-cols-3 gap-4 mt-6 pt-6 border-t'>
            <div className='text-center p-4 bg-blue-50 rounded-xl'>
              <div className='text-2xl font-bold text-blue-600'>128</div>
              <div className='text-sm text-gray-600 mt-1'>Tuần này</div>
            </div>
            <div className='text-center p-4 bg-green-50 rounded-xl'>
              <div className='text-2xl font-bold text-green-600'>102</div>
              <div className='text-sm text-gray-600 mt-1'>Hoàn tất</div>
            </div>
            <div className='text-center p-4 bg-orange-50 rounded-xl'>
              <div className='text-2xl font-bold text-orange-600'>26</div>
              <div className='text-sm text-gray-600 mt-1'>Chờ giao</div>
            </div>
          </div>
        </div>

        {/* Bar chart */}
        <div className='bg-white rounded-2xl shadow-xl p-6'>
          <div className='flex items-center gap-3 mb-6'>
            <div className='w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center'>
              <Users className='w-6 h-6 text-white' />
            </div>
            <div>
              <h3 className='text-xl font-bold text-gray-800'>Loại xe được đặt nhiều</h3>
              <p className='text-sm text-gray-500'>Dựa trên lượt đặt lịch</p>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={carTypeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="type" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Bar dataKey="count" fill="#a855f7" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Latest bookings */}
      <div className='bg-white rounded-2xl shadow-xl'>
        <div className='flex items-center justify-between px-6 py-4 border-b'>
          <div className='flex items-center gap-3'>
            <div className='w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center'>
              <Calendar className='w-6 h-6 text-white' />
            </div>
            <div>
              <p className='text-xl font-bold text-gray-800'>Lịch đặt gần đây</p>
              <p className='text-sm text-gray-500'>5 lịch đặt xe mới nhất</p>
            </div>
          </div>
          <button className='text-sm text-blue-600 hover:text-blue-800 font-medium'>
            Xem tất cả →
          </button>
        </div>

        <div className='pt-4'>
          {dashData.latestBookings && dashData.latestBookings.slice(0, 5).map((item, index) => (
            <div className='flex items-center px-6 py-4 gap-3 hover:bg-gray-50 transition-colors border-b last:border-b-0' key={index}>
              <img className='rounded-md w-16 h-12 object-cover shadow-md' src={item.carData.image} alt="" />
              <div className='flex-1 text-sm'>
                <p className='text-gray-800 font-semibold'>{item.carData.name}</p>
                <p className='text-gray-600 text-xs mt-1'>Ngày đặt: {slotDateFormat(item.date)}</p>
              </div>

              {item.cancelled ? (
                <span className='bg-red-100 text-red-700 px-4 py-2 rounded-full text-xs font-semibold'>
                  Đã hủy
                </span>
              ) : item.isCompleted ? (
                <span className='bg-green-100 text-green-700 px-4 py-2 rounded-full text-xs font-semibold'>
                  Hoàn tất
                </span>
              ) : (
                <img onClick={() => cancelAppointment(item._id)} className='w-10 cursor-pointer hover:scale-110 transition-transform' src={assets.cancel_icon} alt="" />
              )}
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

export default Dashboard
