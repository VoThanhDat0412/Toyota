import { useState, useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { assets } from '../../assets/assets'
import { useNavigate } from 'react-router-dom'

const MyJobs = () => {

  const navigate = useNavigate()
  const backendUrl = import.meta.env.VITE_BACKEND_URL
  
  const [appointments, setAppointments] = useState([])
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [activeTab, setActiveTab] = useState('current') // 'current' hoặc 'history'
  const itemsPerPage = 8

  // --- HÀM LẤY DỮ LIỆU ---
  const fetchJobs = async () => {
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
        const allJobs = data.latestAppointments || []
        
        // Tách công việc hiện tại và lịch sử
        const current = allJobs.filter(
          a => a.status !== 'Hoàn thành' && a.status !== 'Hoàn tất' && a.status !== 'Hủy' && a.status !== 'Cancelled'
        )
        const completed = allJobs.filter(
          a => a.status === 'Hoàn thành' || a.status === 'Hoàn tất' || a.status === 'Hủy' || a.status === 'Cancelled'
        )
        
        setAppointments(current)
        setHistory(completed)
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

  // --- HÀM HOÀN THÀNH CÔNG VIỆC ---
  const handleCompleteJob = async (appointmentId) => {
    const currentToken = localStorage.getItem('nToken')
    try {
      if(!window.confirm("Xác nhận đã hoàn thành công việc này?")) return;

      const { data } = await axios.put(
        backendUrl + '/api/staff/complete-job',
        { appointmentId },
        { headers: { ntoken: currentToken } }
      )

      if (data.success) {
        toast.success("Đã cập nhật trạng thái thành công!")
        fetchJobs() 
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    const tokenCheck = localStorage.getItem('nToken')
    if (!tokenCheck) {
        toast.error("Vui lòng đăng nhập!")
        navigate('/login')
    } else {
        fetchJobs()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) 

  const formatDateTime = (dateString) => {
    if(!dateString) return ""
    const date = new Date(dateString);  
    return `${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')} - ${date.toLocaleDateString('vi-VN')}`
  }

  // Phân trang
  const currentData = activeTab === 'current' ? appointments : history
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = currentData.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(currentData.length / itemsPerPage)

  const paginate = (pageNumber) => setCurrentPage(pageNumber)

  // Reset trang khi đổi tab
  const handleTabChange = (tab) => {
    setActiveTab(tab)
    setCurrentPage(1)
  }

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

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6'>
      
      {/* HEADER */}
      <div className="mb-8">
        <h1 className='text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2'>
          Công việc của tôi
        </h1>
        <p className="text-gray-500">Quản lý và theo dõi tất cả công việc được giao</p>
      </div>

      {/* TABS */}
      <div className='flex gap-4 mb-6'>
        <button
          onClick={() => handleTabChange('current')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
            activeTab === 'current'
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg scale-105'
              : 'bg-white text-gray-600 hover:bg-gray-50 shadow-md'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
          </svg>
          Công việc hiện tại ({appointments.length})
        </button>
        
        <button
          onClick={() => handleTabChange('history')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
            activeTab === 'history'
              ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg scale-105'
              : 'bg-white text-gray-600 hover:bg-gray-50 shadow-md'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          Lịch sử ({history.length})
        </button>
      </div>

      {/* DANH SÁCH CÔNG VIỆC */}
      <div className='bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100'>
        <div className={`px-8 py-6 ${
          activeTab === 'current' 
            ? 'bg-gradient-to-r from-indigo-600 to-purple-600' 
            : 'bg-gradient-to-r from-purple-600 to-pink-600'
        } flex items-center gap-3`}>
          <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
            {activeTab === 'current' ? (
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
              </svg>
            ) : (
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            )}
          </div>
          <h3 className='font-bold text-xl text-white'>
            {activeTab === 'current' ? 'Danh sách công việc cần làm' : 'Lịch sử công việc'}
          </h3>
          <span className='ml-auto bg-white/20 px-4 py-1.5 rounded-full text-white text-sm font-semibold'>
            {currentData.length} việc
          </span>
        </div>

        <div className="divide-y divide-gray-100">
          {currentItems.map((item, index) => (
            <div key={index} className={`flex flex-wrap justify-between items-center px-8 py-6 ${
              activeTab === 'current' 
                ? 'hover:bg-gradient-to-r hover:from-indigo-50/50 hover:to-purple-50/50' 
                : 'hover:bg-gray-50'
            } transition-all duration-300 gap-6 group`}>
              
              {/* CỘT 1: THÔNG TIN KHÁCH & XE */}
              <div className='flex items-center gap-5 min-w-[280px]'>
                <div className="relative">
                  <img 
                    className={`w-16 h-16 rounded-2xl object-cover border-2 ${
                      activeTab === 'current' ? 'border-indigo-200' : 'border-gray-200'
                    } shadow-md ${activeTab === 'current' ? 'group-hover:scale-105' : ''} transition-transform duration-300`}
                    src={item.userId?.image || assets.profile_icon || "https://via.placeholder.com/150"} 
                    alt="Avatar" 
                  />
                  {activeTab === 'current' && (
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
                  )}
                </div>
                <div>
                  <p className={`font-bold text-gray-900 text-lg mb-1 ${
                    activeTab === 'current' ? 'group-hover:text-indigo-600' : ''
                  } transition-colors`}>{item.fullName}</p>
                  <p className='text-sm text-gray-600 flex items-center gap-2 mb-2'>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                    </svg>
                    <span className='font-medium'>{item.phone}</span>
                  </p>
                  <span className={`inline-flex items-center gap-2 ${
                    activeTab === 'current' 
                      ? 'bg-gradient-to-r from-yellow-400 to-amber-400 text-gray-900' 
                      : 'bg-gray-100 text-gray-700'
                  } text-xs font-bold px-3 py-1.5 rounded-full shadow-md`}>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                    </svg>
                    {item.licensePlate}
                  </span>
                </div>
              </div>

              {/* CỘT 2: CHI TIẾT DỊCH VỤ & ĐỊA ĐIỂM */}
              <div className='flex-1 min-w-[240px]'>
                <div className='mb-3'>
                  <span className={`inline-flex items-center gap-2 font-semibold ${
                    activeTab === 'current'
                      ? 'text-indigo-700 bg-gradient-to-r from-indigo-100 to-purple-100'
                      : 'text-gray-700 bg-gray-100'
                  } px-4 py-2 rounded-full text-sm shadow-sm`}>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                    </svg>
                    {item.serviceType}
                  </span>
                </div>
                <p className='text-sm text-gray-700 mb-1 flex items-start gap-2'>
                  <svg className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                    activeTab === 'current' ? 'text-indigo-500' : 'text-gray-500'
                  }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                  <span><span className='font-semibold'>Tại:</span> {item.dealer}</span>
                </p>
                <p className='text-xs text-gray-500 ml-6'>{item.province}</p>
              </div>

              {/* CỘT 3: THỜI GIAN */}
              <div className='min-w-[180px] bg-gray-50 rounded-xl p-4 border border-gray-200'>
                <p className='text-xs text-gray-500 uppercase font-semibold mb-2 flex items-center gap-2'>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  {activeTab === 'current' ? 'Thời gian hẹn' : 'Thời gian'}
                </p>
                <p className='text-gray-900 font-bold text-base'>
                  {formatDateTime(item.date)}
                </p>
              </div>

              {/* CỘT 4: TRẠNG THÁI & NÚT BẤM */}
              <div className='min-w-[180px] flex justify-end'>
                {activeTab === 'history' ? (
                  item.status === 'Hoàn thành' || item.status === 'Hoàn tất' ? (
                    <div className='flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-bold text-sm shadow-lg'>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                      Hoàn thành
                    </div>
                  ) : (
                    <span className='px-5 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl font-bold text-sm shadow-lg'>Đã hủy</span>
                  )
                ) : (
                  <button 
                    onClick={() => handleCompleteJob(item._id)}
                    className='group/btn flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl text-sm font-bold shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 relative overflow-hidden'
                  >
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
                    <svg className="w-5 h-5 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <span className="relative z-10">Xong việc</span>
                  </button>
                )}
              </div>

            </div>
          ))}

          {currentItems.length === 0 && (
            <div className='p-16 flex flex-col items-center justify-center'>
              <div className="relative mb-6">
                <div className={`absolute inset-0 ${
                  activeTab === 'current'
                    ? 'bg-gradient-to-r from-indigo-500/20 to-purple-500/20'
                    : 'bg-gradient-to-r from-purple-500/20 to-pink-500/20'
                } rounded-full blur-xl`}></div>
                <svg className="w-24 h-24 text-gray-300 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
                </svg>
              </div>
              <p className='text-xl font-bold text-gray-700 mb-2'>
                {activeTab === 'current' 
                  ? 'Tuyệt vời! Bạn đã hoàn thành hết công việc' 
                  : 'Chưa có lịch sử công việc'}
              </p>
              <p className='text-sm text-gray-500'>
                {activeTab === 'current'
                  ? 'Hiện chưa có công việc mới. Vui lòng chờ hệ thống phân công.'
                  : 'Các công việc đã hoàn thành sẽ hiển thị ở đây.'}
              </p>
            </div>
          )}
        </div>

        {/* PHÂN TRANG */}
        {totalPages > 1 && (
          <div className='px-8 py-6 bg-gray-50 border-t border-gray-200 flex items-center justify-between'>
            <div className='text-sm text-gray-600'>
              Hiển thị <span className='font-semibold'>{indexOfFirstItem + 1}</span> đến{' '}
              <span className='font-semibold'>{Math.min(indexOfLastItem, currentData.length)}</span> trong tổng số{' '}
              <span className='font-semibold'>{currentData.length}</span> việc
            </div>

            <div className='flex items-center gap-2'>
              {/* Nút Previous */}
              <button
                onClick={() => paginate(currentPage - 1)}
                disabled={currentPage === 1}
                className={`p-2 rounded-lg transition-all duration-300 ${
                  currentPage === 1
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-white text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 shadow-sm'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
                </svg>
              </button>

              {/* Số trang */}
              {[...Array(totalPages)].map((_, index) => {
                const pageNumber = index + 1
                if (
                  pageNumber === 1 ||
                  pageNumber === totalPages ||
                  (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                ) {
                  return (
                    <button
                      key={pageNumber}
                      onClick={() => paginate(pageNumber)}
                      className={`min-w-[40px] h-10 px-3 rounded-lg font-semibold transition-all duration-300 ${
                        currentPage === pageNumber
                          ? activeTab === 'current'
                            ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg scale-110'
                            : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg scale-110'
                          : 'bg-white text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 shadow-sm'
                      }`}
                    >
                      {pageNumber}
                    </button>
                  )
                } else if (pageNumber === currentPage - 2 || pageNumber === currentPage + 2) {
                  return <span key={pageNumber} className='text-gray-400 px-2'>...</span>
                }
                return null
              })}

              {/* Nút Next */}
              <button
                onClick={() => paginate(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`p-2 rounded-lg transition-all duration-300 ${
                  currentPage === totalPages
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-white text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 shadow-sm'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>

    </div>
  )
}

export default MyJobs