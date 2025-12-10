import { useContext } from 'react'
import { DoctorContext } from './context/DoctorContext';
import { AdminContext } from './context/AdminContext';
import { StaffContext } from './context/StaffContext';
import { Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'

import Dashboard from './pages/Admin/Dashboard';
import AllAppointments from './pages/Admin/AllAppointments';
import AddDoctor from './pages/Admin/AddDoctor';
import DoctorsList from './pages/Admin/DoctorsList';
import Login from './pages/Login';

import DoctorAppointments from './pages/Doctor/DoctorAppointments';
import DoctorDashboard from './pages/Doctor/DoctorDashboard';
import DoctorProfile from './pages/Doctor/DoctorProfile';

import ServiceList from './pages/Admin/ServiceList'
import AddService from './pages/Admin/AddService'
import AdminBookings from './pages/Admin/AdminBookings';

import AddCar from './pages/Admin/AddCar';
import CarAdminList from './pages/Admin/CarAdminList';

import AddConsultant from './pages/Admin/AddConsultant';
import ConsultantsList from './pages/Admin/ConsultantsList';
import AdminContact from './pages/Admin/AdminContact';
import AddStaff from './pages/Admin/AddStaff';
import StaffList from './pages/Admin/StaffList'

import StaffDashboard from './pages/Staff/StaffDashboard';
import StaffProfile from './pages/Staff/StaffProfile';
import MyJobs from './pages/Staff/MyJobs';

const App = () => {

  const { dToken } = useContext(DoctorContext)
  const { aToken } = useContext(AdminContext)
  const { nToken } = useContext(StaffContext)
  if (!dToken && !aToken && !nToken) {
    return (
      <>
        <ToastContainer />
        <Login />
      </>
    )
  }

  return (
    <div className="bg-[#F8F9FD] flex">
      <ToastContainer />

      {/* SIDEBAR */}
      <div className="fixed left-0 top-0 w-64 min-h-screen border-r bg-white z-40">
        <Sidebar />
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 ml-64 min-h-screen">
        <Navbar />

        <div className="p-4">
          <Routes>
            <Route path='/' element={<></>} />

            {/* ADMIN ROUTES */}
            <Route path='/admin-dashboard' element={<Dashboard />} />
            <Route path='/all-appointments' element={<AllAppointments />} />
            <Route path='/add-doctor' element={<AddDoctor />} />
            <Route path='/doctor-list' element={<DoctorsList />} />
            <Route path='/admin-booking' element={<AdminBookings />} />
            <Route path='/services-list' element={<ServiceList />} />
            <Route path='/add-service' element={<AddService />} />
            <Route path='/add-car' element={<AddCar />} />
            <Route path='/car-list' element={<CarAdminList />} />
            <Route path='/add-consultant' element={<AddConsultant />} />
            <Route path='/consultants-list' element={<ConsultantsList />} />
            <Route path='/admin-contacts' element={<AdminContact />} />
            <Route path='/staff-list' element={<StaffList />} />
            <Route path='/add-staff' element={<AddStaff />} />

            {/* DOCTOR ROUTES */}
            <Route path='/doctor-dashboard' element={<DoctorDashboard />} />
            <Route path='/doctor-appointments' element={<DoctorAppointments />} />
            <Route path='/doctor-profile' element={<DoctorProfile />} />

            <Route path='/staff-dashboard' element={<StaffDashboard />} />
            <Route path='/staff-profile' element={<StaffProfile />} />
            <Route path="/my-jobs" element={<MyJobs />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

export default App
