/* eslint-disable react/jsx-no-undef */
import { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { DoctorContext } from '../context/DoctorContext'
import { AdminContext } from '../context/AdminContext'
import { StaffContext } from '../context/StaffContext'
import { ClipboardList } from "lucide-react";
import { Home, Calendar, UserPlus, Users, Wrench, Car, List, Phone, User } from 'lucide-react'

const Sidebar = () => {

  const { dToken } = useContext(DoctorContext)
  const { aToken } = useContext(AdminContext)
  const { nToken } = useContext(StaffContext)


  return (
    <div className='min-h-screen bg-white shadow-2xl'>
      {/* ADMIN MENU */}
      {aToken && (
        <ul className='p-4 space-y-1'>

          <NavLink to={'/admin-dashboard'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 
              ${isActive ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg scale-105' : 'text-gray-700 hover:bg-gray-100'}`
            }>
            <Home className='w-5 h-5 min-w-5' />
            <p className='text-sm font-medium'>Tổng quan</p>
          </NavLink>

          <NavLink to={'/all-appointments'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 
              ${isActive ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg scale-105' : 'text-gray-700 hover:bg-gray-100'}`
            }>
            <Calendar className='w-5 h-5 min-w-5' />
            <p className='text-sm font-medium'>Lịch hẹn</p>
          </NavLink>

          <NavLink to={'/admin-booking'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 
              ${isActive ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg scale-105' : 'text-gray-700 hover:bg-gray-100'}`
            }>
            <Calendar className='w-5 h-5 min-w-5' />
            <p className='text-sm font-medium'>Quản lý lịch hẹn</p>
          </NavLink>

          <NavLink to={'/add-staff'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 
              ${isActive ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg scale-105' : 'text-gray-700 hover:bg-gray-100'}`
            }>
            <UserPlus className='w-5 h-5 min-w-5' />
            <p className='text-sm font-medium'>Thêm thợ</p>
          </NavLink>

          <NavLink to={'/staff-list'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 
              ${isActive ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg scale-105' : 'text-gray-700 hover:bg-gray-100'}`
            }>
            <Users className='w-5 h-5 min-w-5' />
            <p className='text-sm font-medium'>Danh sách thợ</p>
          </NavLink>

          <NavLink to={'/add-service'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 
              ${isActive ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg scale-105' : 'text-gray-700 hover:bg-gray-100'}`
            }>
            <UserPlus className='w-5 h-5 min-w-5' />
            <p className='text-sm font-medium'>Thêm dịch vụ</p>
          </NavLink>

          <NavLink to={'/services-list'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 
              ${isActive ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg scale-105' : 'text-gray-700 hover:bg-gray-100'}`
            }>
            <Wrench className='w-5 h-5 min-w-5' />
            <p className='text-sm font-medium'>Danh sách dịch vụ</p>
          </NavLink>

          <NavLink to={'/add-car'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 
              ${isActive ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg scale-105' : 'text-gray-700 hover:bg-gray-100'}`
            }>
            <UserPlus className='w-5 h-5 min-w-5' />
            <p className='text-sm font-medium'>Thêm xe</p>
          </NavLink>

          <NavLink to={'/car-list'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 
              ${isActive ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg scale-105' : 'text-gray-700 hover:bg-gray-100'}`
            }>
            <Car className='w-5 h-5 min-w-5' />
            <p className='text-sm font-medium'>Danh sách xe</p>
          </NavLink>

          <NavLink to={'/add-consultant'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 
              ${isActive ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg scale-105' : 'text-gray-700 hover:bg-gray-100'}`
            }>
            <UserPlus className='w-5 h-5 min-w-5' />
            <p className='text-sm font-medium'>Thêm tư vấn viên</p>
          </NavLink>

          <NavLink to={'/consultants-list'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 
              ${isActive ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg scale-105' : 'text-gray-700 hover:bg-gray-100'}`
            }>
            <List className='w-5 h-5 min-w-5' />
            <p className='text-sm font-medium'>Danh sách tư vấn</p>
          </NavLink>

          <NavLink to={'/admin-contacts'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 
              ${isActive ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg scale-105' : 'text-gray-700 hover:bg-gray-100'}`
            }>
            <Phone className='w-5 h-5 min-w-5' />
            <p className='text-sm font-medium'>Liên hệ</p>
          </NavLink>

        </ul>
      )}

      {/* DOCTOR MENU */}
      {dToken && (
        <ul className='p-4 space-y-1'>

          <NavLink to={'/doctor-dashboard'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 
              ${isActive ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg scale-105' : 'text-gray-700 hover:bg-gray-100'}`
            }>
            <Home className='w-5 h-5 min-w-5' />
            <p className='text-sm font-medium'>Tổng quan</p>
          </NavLink>

          <NavLink to={'/doctor-appointments'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 
              ${isActive ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg scale-105' : 'text-gray-700 hover:bg-gray-100'}`
            }>
            <Calendar className='w-5 h-5 min-w-5' />
            <p className='text-sm font-medium'>Lịch hẹn</p>
          </NavLink>

          <NavLink to={'/doctor-profile'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 
              ${isActive ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg scale-105' : 'text-gray-700 hover:bg-gray-100'}`
            }>
            <User className='w-5 h-5 min-w-5' />
            <p className='text-sm font-medium'>Hồ sơ</p>
          </NavLink>

        </ul>
      )}
      {/* STAFF MENU */}
      {nToken && (
        <ul className='p-4 space-y-1'>

          <NavLink to={'/staff-dashboard'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 
        ${isActive ? 'bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg scale-105' : 'text-gray-700 hover:bg-gray-100'}`
            }>
            <Home className='w-5 h-5 min-w-5' />
            <p className='text-sm font-medium'>Tổng quan</p>
          </NavLink>

          <NavLink to={'/my-jobs'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 
        ${isActive ? 'bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg scale-105' : 'text-gray-700 hover:bg-gray-100'}`
            }>
            {/* Dùng icon ClipboardList hoặc Wrench đều hợp */}
            <ClipboardList className='w-5 h-5 min-w-5' /> 
            <p className='text-sm font-medium'>Công việc của tôi</p>
          </NavLink>

          {/* Bỏ mục Job Detail ở đây đi nhé */}

          <NavLink to={'/staff-profile'} 
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 
        ${isActive ? 'bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg scale-105' : 'text-gray-700 hover:bg-gray-100'}`
            }>
            <User className='w-5 h-5 min-w-5' />
            <p className='text-sm font-medium'>Hồ sơ cá nhân</p>
          </NavLink>

        </ul>
      )}

    </div>
  )
}

export default Sidebar