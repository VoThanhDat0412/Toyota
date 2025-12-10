
import Navbar from './components/Navbar'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Doctors from './pages/Doctors'
import Login from './pages/Login'
import About from './pages/About'
import Contact from './pages/Contact'
import Appointment from './pages/Appointment'
import MyAppointments from './pages/MyAppointments'
import MyProfile from './pages/MyProfile'
import Footer from './components/Footer'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Verify from './pages/Verify'
import SocialIcons from './components/SocialIcons'
import Services from './pages/Services'
import BookingForm from './pages/BookingForm'
import BookingHistory from './pages/BookingHistory'
import WarrantySection from './components/WarrantySection'
import HomeConsultants from './components/HomeConsultants'
import ConsultantsPage from './pages/ConsultantsPage'
import ContactConsultant from './components/ContactConsultant'
import CarList from './pages/CarList'
import ToyotaTechPage from './pages/ToyotaTechPage'

const App = () => {
  return (
    <div className='w-full min-h-screen overflow-x-hidden'>
      <ToastContainer />
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/doctors' element={<Doctors />} />
        <Route path='/doctors/:speciality' element={<Doctors />} />
        <Route path='/login' element={<Login />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/appointment/:docId' element={<Appointment />} />
        <Route path='/my-appointments' element={<MyAppointments />} />
        <Route path='/my-profile' element={<MyProfile />} />
        <Route path='/verify' element={<Verify />} />
        <Route path='/services' element={<Services />} />
        <Route path='/booking' element={<BookingForm />} />
        <Route path='/booking-history' element={<BookingHistory />} />
        <Route path='/warranty-section' element={<WarrantySection />} />
        <Route path='/consultants' element={<ConsultantsPage />} />
        <Route path='/home-consultants' element={<HomeConsultants />} />
        <Route path='/contact-consultant' element={<ContactConsultant />} />
        <Route path='/car-list' element={<CarList />} />
        <Route path='/toyota-techpage' element={< ToyotaTechPage/>}/>
      </Routes>
      
      <SocialIcons />
      <Footer />
    </div>
  )
}

export default App