import { useContext } from 'react'
import { assets } from '../assets/assets'
import { DoctorContext } from '../context/DoctorContext'
import { AdminContext } from '../context/AdminContext'
import { StaffContext } from '../context/StaffContext'  // ⭐ thêm StaffContext
import { useNavigate } from 'react-router-dom'
import { Bell, Settings, LogOut, Menu, Search } from 'lucide-react'

const Navbar = () => {

  const { dToken, setDToken } = useContext(DoctorContext)
  const { aToken, setAToken } = useContext(AdminContext)
  const { nToken, setNToken } = useContext(StaffContext) // ⭐ lấy Staff token

  const navigate = useNavigate()

  const logout = () => {
    navigate('/')

    // ⭐ XÓA TẤT CẢ TOKEN
    setDToken('')
    localStorage.removeItem('dToken')

    setAToken('')
    localStorage.removeItem('aToken')

    setNToken('')
    localStorage.removeItem('nToken')
  }
  const currentRole = aToken ? 'Admin' : dToken ? 'Doctor' : nToken ? 'Staff' : 'Guest'

  return (
    <div className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-200">
      <div className="flex justify-between items-center px-3 sm:px-6 lg:px-10 py-3">

        {/* LEFT */}
        <div className="flex items-center gap-3 sm:gap-4">

          <button className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition">
            <Menu className="w-6 h-6 text-gray-700" />
          </button>

          <img
            onClick={() => navigate('/')}
            src={assets.logo_toyota}
            alt="Logo"
            className="w-28 sm:w-32 lg:w-16 cursor-pointer hover:opacity-80 transition"
          />

          <span className={`
            hidden sm:inline px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold
            ${currentRole === 'Admin'
              ? 'bg-red-600 text-white'
              : currentRole === 'Doctor'
              ? 'bg-blue-600 text-white'
              : currentRole === 'Staff'
              ? 'bg-green-600 text-white'
              : 'bg-gray-400 text-white'}
          `}>
            {currentRole}
          </span>
        </div>

        {/* CENTER: Search */}
        <div className="hidden md:flex flex-1 max-w-md mx-6">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Tìm kiếm..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-full 
              focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
            />
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-2 sm:gap-3">

          <button className="relative p-2 hover:bg-gray-100 rounded-full transition group">
            <Bell className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700 group-hover:text-red-600" />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
          </button>

          <button className="hidden sm:block p-2 hover:bg-gray-100 rounded-full transition group">
            <Settings className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700 group-hover:text-red-600" />
          </button>

          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 hover:bg-gray-50 rounded-full cursor-pointer transition">
            <div className="w-9 h-9 bg-gradient-to-br from-red-500 to-orange-500 text-white rounded-full flex items-center justify-center font-bold shadow">
              {currentRole[0]}
            </div>
            <div className="hidden lg:block leading-tight">
              <p className="text-sm font-semibold text-gray-800">
                {currentRole === 'Admin'
                  ? 'Quản trị viên'
                  : currentRole === 'Doctor'
                  ? 'Bác sĩ'
                  : currentRole === 'Staff'
                  ? 'Nhân viên'
                  : 'Khách'}
              </p>
              <p className="text-xs text-gray-500">
                {currentRole} Panel
              </p>
            </div>
          </div>

          <button
            onClick={logout}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm 
          font-medium px-4 sm:px-5 py-2 rounded-full shadow-md transition transform hover:scale-105"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Đăng xuất</span>
          </button>
        </div>
      </div>

      {/* MOBILE Badge */}
      <div className="sm:hidden px-4 pb-3">
        <span className={`
          inline-block px-3 py-1 rounded-full text-xs font-semibold
          ${currentRole === 'Admin'
            ? 'bg-red-600 text-white'
            : currentRole === 'Doctor'
            ? 'bg-blue-600 text-white'
            : currentRole === 'Staff'
            ? 'bg-green-600 text-white'
            : 'bg-gray-400 text-white'}
        `}>
          {currentRole}
        </span>
      </div>

    </div>
  )
}

export default Navbar
