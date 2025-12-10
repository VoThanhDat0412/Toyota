// eslint-disable-next-line no-unused-vars
import { useContext, useState } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'

const MyProfile = () => {
  const [isEdit, setIsEdit] = useState(false)
  const [image, setImage] = useState(false)
  const { token, backendUrl, userData, setUserData, loadUserProfileData } = useContext(AppContext)

  // 🛠 Cập nhật thông tin user
  const updateUserProfileData = async () => {
    try {
      const formData = new FormData()
      formData.append('name', userData.name)
      formData.append('email', userData.email) // Cập nhật email
      formData.append('phone', userData.phone)
      formData.append('address', JSON.stringify(userData.address))
      formData.append('gender', userData.gender)
      formData.append('dob', userData.dob)
      if (image) formData.append('image', image)

      const { data } = await axios.post(
        backendUrl + '/api/user/update-profile',
        formData,
        { headers: { token } }
      )

      if (data.success) {
        toast.success(data.message)
        await loadUserProfileData()
        setIsEdit(false)
        setImage(false)
      } else toast.error(data.message)
    } catch (error) {
      console.error(error)
      toast.error('Cập nhật thất bại: ' + error.message)
    }
  }

  return userData ? (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-sky-200 via-sky-100 to-green-200">

      {/* 🌞 Mặt trời chiếu sáng */}
      <div className="absolute top-10 right-10 w-64 h-64 bg-yellow-300 rounded-full blur-3xl opacity-40 animate-sunFloat"></div>

      {/* ☁️ Mây bay */}
      <div className="cloud cloud1"></div>
      <div className="cloud cloud2"></div>

      {/* 🐦 Chim bay */}
      <div className="bird bird1">hehe</div>
      <div className="bird bird2">hehe</div>

      {/* 🌿 Cỏ */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-green-500 to-green-300 overflow-hidden">
        <div className="grass"></div>
      </div>

      {/* 📄 Thẻ thông tin người dùng */}
      <div className="relative z-10 max-w-lg w-full bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-8 flex flex-col gap-2 text-sm text-gray-700 animate-fadeIn">

        {isEdit ? (
          <label htmlFor='image'>
            <div className='inline-block relative cursor-pointer mx-auto'>
              <img
                className='w-36 rounded-full opacity-80 shadow-md'
                src={image ? URL.createObjectURL(image) : userData.image}
                alt="avatar"
              />
              <img
                className='w-10 absolute bottom-2 right-2'
                src={image ? '' : assets.upload_icon}
                alt="upload"
              />
            </div>
            <input onChange={(e) => setImage(e.target.files[0])} type="file" id="image" hidden />
          </label>
        ) : (
          <img className='w-36 rounded-full mx-auto shadow-md' src={userData.image} alt="avatar" />
        )}

        {isEdit
          ? <input
              className='bg-gray-50 text-3xl font-medium text-center mt-4'
              type="text"
              onChange={(e) => setUserData(prev => ({ ...prev, name: e.target.value }))}
              value={userData.name}
            />
          : <p className='font-medium text-3xl text-center text-[#262626] mt-4'>{userData.name}</p>
        }

        <hr className='bg-[#ADADAD] h-[1px] border-none my-4' />

        <div>
          <p className='text-gray-600 mt-3 text-center'>THÔNG TIN LIÊN HỆ</p>
          <div className='grid grid-cols-[1fr_2fr] gap-y-2.5 mt-3 text-[#363636]'>

            <p className='font-medium'>Email:</p>
            {isEdit ? (
              <input
                className='bg-gray-50 max-w-52 text-blue-500'
                type='email'
                onChange={(e) => setUserData(prev => ({ ...prev, email: e.target.value }))}
                value={userData.email}
              />
            ) : (
              <p className='text-blue-500'>{userData.email}</p>
            )}

            <p className='font-medium'>SĐT:</p>
            {isEdit
              ? <input
                  className='bg-gray-50 max-w-52'
                  type="text"
                  onChange={(e) => setUserData(prev => ({ ...prev, phone: e.target.value }))}
                  value={userData.phone}
                />
              : <p className='text-blue-500'>{userData.phone}</p>
            }

            <p className='font-medium'>Địa chỉ:</p>
            {isEdit
              ? <div>
                  <input
                    className='bg-gray-50 mb-1 w-full'
                    type="text"
                    onChange={(e) => setUserData(prev => ({
                      ...prev,
                      address: { ...prev.address, line1: e.target.value }
                    }))}
                    value={userData.address.line1}
                  />
                  <input
                    className='bg-gray-50 w-full'
                    type="text"
                    onChange={(e) => setUserData(prev => ({
                      ...prev,
                      address: { ...prev.address, line2: e.target.value }
                    }))}
                    value={userData.address.line2}
                  />
                </div>
              : <p className='text-gray-500'>
                  {userData.address.line1}<br />{userData.address.line2}
                </p>
            }
          </div>
        </div>

        <div>
          <p className='text-[#797979] mt-3 text-center'>THÔNG TIN KHÁC</p>
          <div className='grid grid-cols-[1fr_2fr] gap-y-2.5 mt-3 text-gray-600'>
            <p className='font-medium'>Giới tính:</p>
            {isEdit
              ? <select
                  className='max-w-20 bg-gray-50'
                  onChange={(e) => setUserData(prev => ({ ...prev, gender: e.target.value }))}
                  value={userData.gender}
                >
                  <option value="Not Selected">Không chọn</option>
                  <option value="Male">Nam</option>
                  <option value="Female">Nữ</option>
                </select>
              : <p className='text-gray-500'>{userData.gender}</p>
            }

            <p className='font-medium'>Ngày sinh:</p>
            {isEdit
              ? <input
                  className='max-w-28 bg-gray-50'
                  type='date'
                  onChange={(e) => setUserData(prev => ({ ...prev, dob: e.target.value }))}
                  value={userData.dob}
                />
              : <p className='text-gray-500'>{userData.dob}</p>
            }
          </div>
        </div>

        <div className='mt-10 flex justify-center'>
          {isEdit
            ? <button
                onClick={updateUserProfileData}
                className='border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all shadow-md'
              >
                Lưu
              </button>
            : <button
                onClick={() => setIsEdit(true)}
                className='border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all shadow-md'
              >
                Sửa
              </button>
          }
        </div>
      </div>
    </div>
  ) : null
}

export default MyProfile
