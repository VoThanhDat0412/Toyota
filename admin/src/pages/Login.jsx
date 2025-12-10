import axios from 'axios'
import { useContext, useState } from 'react'
import { DoctorContext } from '../context/DoctorContext'
import { AdminContext } from '../context/AdminContext'
import { StaffContext } from '../context/StaffContext'
import { toast } from 'react-toastify'
// import { useNavigate } from 'react-router-dom' // <-- Có thể bỏ hoặc giữ dòng này, nhưng ta sẽ dùng window.location

const Login = () => {

  const [state, setState] = useState('Admin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const backendUrl = import.meta.env.VITE_BACKEND_URL

  const { setDToken } = useContext(DoctorContext)
  const { setAToken } = useContext(AdminContext)
  const { setNToken } = useContext(StaffContext)

  // const navigate = useNavigate() // Không cần dùng navigate nữa để tránh lỗi delay

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (state === 'Admin') {
        const { data } = await axios.post(backendUrl + '/api/admin/login', { email, password })
        if (data.success) {
          localStorage.setItem('aToken', data.token)
          setAToken(data.token)
          // Dùng window.location.href để đảm bảo load lại trang
          window.location.href = '/admin-dashboard' 
        } else {
          toast.error(data.message)
        }

      } else if (state === 'Doctor') {
        const { data } = await axios.post(backendUrl + '/api/doctor/login', { email, password })
        if (data.success) {
          localStorage.setItem('dToken', data.token)
          setDToken(data.token)
          window.location.href = '/doctor-dashboard'
        } else {
          toast.error(data.message)
        }

      } else if (state === 'Staff') {
        const { data } = await axios.post(backendUrl + '/api/staff/login', { email, password })
        console.log("SERVER TRẢ VỀ:", data); 
        if (data.success) {
          // 1. Lưu token (QUAN TRỌNG)
          localStorage.setItem('nToken', data.ntoken)
          // 2. Set Context (để cập nhật tạm thời)
          setNToken(data.token)
          
          // 3. SỬA LỖI Ở ĐÂY: Dùng window.location thay vì navigate
          // Lệnh này ép trình duyệt chuyển link ngay lập tức và nhận token từ localStorage
          window.location.href = '/staff-dashboard'
          
        } else {
          toast.error(data.message)
        }
      }

    } catch (error) {
       console.log(error)
       toast.error(error.response?.data?.message || error.message)
    }
  }

  // --- BỎ useEffect navigate cũ đi để tránh xung đột ---

  return (
    <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
      <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg'>
        
        <p className='text-2xl font-semibold m-auto'>
          <span className='text-primary'>{state}</span> Login
        </p>

        <div className='w-full '>
          <p>Email</p>
          <input 
            onChange={(e) => setEmail(e.target.value)} 
            value={email} 
            className='border border-[#DADADA] rounded w-full p-2 mt-1' 
            type="email" required 
          />
        </div>

        <div className='w-full '>
          <p>Password</p>
          <input 
            onChange={(e) => setPassword(e.target.value)} 
            value={password} 
            className='border border-[#DADADA] rounded w-full p-2 mt-1' 
            type="password" required 
          />
        </div>

        <button className='bg-primary text-white w-full py-2 rounded-md text-base'>Login</button>

        {
          state === 'Admin'
            ? <p>Doctor Login? <span onClick={() => setState('Doctor')} className='text-primary underline cursor-pointer'>Click here</span></p>
            : state === 'Doctor'
              ? <p>Staff Login? <span onClick={() => setState('Staff')} className='text-primary underline cursor-pointer'>Click here</span></p>
              : <p>Admin Login? <span onClick={() => setState('Admin')} className='text-primary underline cursor-pointer'>Click here</span></p>
        }

      </div>
    </form>
  )
}

export default Login