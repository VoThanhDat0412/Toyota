import { useState, useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const StaffDashboard = () => {

  const navigate = useNavigate()
  const backendUrl = import.meta.env.VITE_BACKEND_URL
  
  const [dashData, setDashData] = useState(null)
  const [loading, setLoading] = useState(true)

  // --- HÀM LẤY DỮ LIỆU DASHBOARD ---
  const fetchDashboardData = async () => {
    const currentToken = localStorage.getItem('nToken')
    
    if (!currentToken) {
        setLoading(false)
        return
    }

    try {
      const { data } = await axios.get(backendUrl + '/api/staff/dashboard', {
        headers: { ntoken: currentToken } 
      })

      if (data.success) {
        setDashData(data.dashData)
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      console.log(error)
      if (error.response?.status === 401) {
        localStorage.removeItem('nToken')
        navigate('/login')
      } else {
        toast.error("Lỗi tải dữ liệu")
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const tokenCheck = localStorage.getItem('nToken')
    if (!tokenCheck) {
        toast.error("Vui lòng đăng nhập!")
        navigate('/login')
    } else {
        fetchDashboardData()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) 

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600 mb-4"></div>
          <p className="text-gray-600 font-medium">Đang tải dữ liệu...</p>
        </div>
      </div>
    )
  }

  if (!dashData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
          <svg className="w-20 h-20 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
          </svg>
          <p className="text-gray-600 font-medium">Không có dữ liệu. Vui lòng đăng nhập lại.</p>
        </div>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6'>
      
      {/* HEADER */}
      <div className="mb-8">
        <h1 className='text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2'>
          Bảng điều khiển
        </h1>
        <p className="text-gray-500">Thống kê và hiệu suất làm việc của bạn</p>
      </div>

      {/* --- PHẦN THỐNG KÊ (CARDS) --- */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
        {/* Card Tổng công việc */}
        <div className='bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-indigo-100 relative overflow-hidden group cursor-pointer'>
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
          <div className='flex items-center gap-4 relative z-10'>
            <div className='p-4 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300'>
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
              </svg>
            </div>
            <div>
              <p className='text-3xl font-bold text-gray-800 mb-1'>{dashData.appointments || 0}</p>
              <p className='text-gray-500 font-medium text-sm'>Tổng công việc</p>
            </div>
          </div>
        </div>

        {/* Card Hoàn thành */}
        <div className='bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-green-100 relative overflow-hidden group cursor-pointer'>
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
          <div className='flex items-center gap-4 relative z-10'>
            <div className='p-4 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300'>
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <div>
              <p className='text-3xl font-bold text-gray-800 mb-1'>{dashData.completed || 0}</p>
              <p className='text-gray-500 font-medium text-sm'>Đã hoàn thành</p>
            </div>
          </div>
        </div>

        {/* Card Đang chờ */}
        <div className='bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-orange-100 relative overflow-hidden group cursor-pointer'>
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-500/10 to-amber-500/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
          <div className='flex items-center gap-4 relative z-10'>
            <div className='p-4 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300'>
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <div>
              <p className='text-3xl font-bold text-gray-800 mb-1'>{dashData.pending || 0}</p>
              <p className='text-gray-500 font-medium text-sm'>Đang chờ xử lý</p>
            </div>
          </div>
        </div>

        {/* Card Hiệu suất */}
        <div className='bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-100 relative overflow-hidden group cursor-pointer'>
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
          <div className='flex items-center gap-4 relative z-10'>
            <div className='p-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300'>
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
              </svg>
            </div>
            <div>
              <p className='text-3xl font-bold text-gray-800 mb-1'>
                {dashData.appointments > 0 
                  ? ((dashData.completed / dashData.appointments * 100) || 0).toFixed(1)
                  : 0}%
              </p>
              <p className='text-gray-500 font-medium text-sm'>Tỷ lệ hoàn thành</p>
            </div>
          </div>
        </div>
      </div>

      {/* Thông báo chào mừng */}
      <div className='mt-8 bg-white rounded-2xl shadow-lg p-8 border border-gray-100'>
        <div className='flex items-center gap-4 mb-4'>
          <div className='p-3 bg-indigo-100 rounded-full'>
            <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
          <div>
            <h2 className='text-2xl font-bold text-gray-800'>Chào mừng bạn quay trở lại!</h2>
            <p className='text-gray-600 mt-1'>Hãy hoàn thành tốt các công việc được giao hôm nay nhé.</p>
          </div>
        </div>
        
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mt-6'>
          <div className='flex items-start gap-3 p-4 bg-blue-50 rounded-xl'>
            <svg className="w-6 h-6 text-blue-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <div>
              <p className='font-semibold text-gray-800'>Làm việc chuyên nghiệp</p>
              <p className='text-sm text-gray-600 mt-1'>Luôn đảm bảo chất lượng dịch vụ tốt nhất</p>
            </div>
          </div>
          
          <div className='flex items-start gap-3 p-4 bg-green-50 rounded-xl'>
            <svg className="w-6 h-6 text-green-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <div>
              <p className='font-semibold text-gray-800'>Đúng giờ hẹn</p>
              <p className='text-sm text-gray-600 mt-1'>Tuân thủ lịch trình và thời gian</p>
            </div>
          </div>
          
          <div className='flex items-start gap-3 p-4 bg-purple-50 rounded-xl'>
            <svg className="w-6 h-6 text-purple-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
            </svg>
            <div>
              <p className='font-semibold text-gray-800'>Thái độ tốt</p>
              <p className='text-sm text-gray-600 mt-1'>Phục vụ khách hàng chu đáo, nhiệt tình</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default StaffDashboard