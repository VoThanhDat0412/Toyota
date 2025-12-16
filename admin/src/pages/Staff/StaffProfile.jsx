import  { useContext, useState, useEffect } from 'react'
import { StaffContext } from '../../context/StaffContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { assets } from '../../assets/assets'
const StaffProfile = () => {

  const { nToken, backendUrl, profileData, getProfileData } = useContext(StaffContext)
  const [isEdit, setIsEdit] = useState(false)
  const [userData, setUserData] = useState(null)
  const [image, setImage] = useState(false)
  useEffect(() => {
    if (nToken) {
      getProfileData()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nToken])
  useEffect(() => {
    if (profileData) {
      setUserData(profileData)
    }
  }, [profileData])
  const updateProfile = async () => {
    try {
      const formData = new FormData()
      formData.append('name', userData.name)
      formData.append('phone', userData.phone)
      formData.append('address', userData.address)
      formData.append('gender', userData.gender)
      formData.append('age', userData.age)
      formData.append('description', userData.description)
      if (image) {
        formData.append('image', image)
      }
      const { data } = await axios.post(backendUrl + '/api/staff/update-profile', formData, {
        headers: { ntoken: nToken }
      })

      if (data.success) {
        toast.success(data.message)
        setIsEdit(false) 
        setImage(false)
        getProfileData()
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }
  return userData && (
    <div className='m-5 max-w-4xl'>
      
      <div className='flex flex-col gap-4 bg-white p-8 rounded-xl shadow-lg border border-gray-100'>
        <div className='flex items-center gap-6 flex-wrap'>
          <div className='relative'>
            <img 
              className='w-32 h-32 rounded-full object-cover border-4 border-gray-100 shadow-sm' 
              src={image ? URL.createObjectURL(image) : userData.image || assets.profile_icon} 
              alt="" 
            />
            {isEdit && (
              <label htmlFor="image" className='absolute bottom-0 right-0 w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-indigo-700 transition-colors shadow'>
                <img className='w-4 h-4 filter invert' src={assets.upload_icon} alt="" />
                <input onChange={(e) => setImage(e.target.files[0])} type="file" id="image" hidden />
              </label>
            )}
          </div>

          <div className='flex-1 min-w-[200px]'>
            {isEdit 
              ? <input 
                  className='text-3xl font-bold text-gray-800 bg-gray-50 border border-gray-200 rounded px-2 py-1 w-full max-w-md focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-2' 
                  type="text" 
                  value={userData.name} 
                  onChange={e => setUserData(prev => ({ ...prev, name: e.target.value }))} 
                />
              : <h1 className='text-3xl font-bold text-gray-800 flex items-center gap-2 mb-2'>
                  {userData.name}
                </h1>
            }
            <div className='flex items-center gap-2'>
               <span className='text-sm font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100'>
                  {userData.specialty}
               </span>
               <p className='text-gray-500'>{userData.email}</p>
            </div>
          </div>
        </div>

        <hr className='border-gray-100 my-4' />
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
          <div>
            <h3 className=' font-bold text-gray-700 mb-4 uppercase text-sm tracking-wide border-b pb-2'>Thông tin liên hệ</h3>
            <div className='space-y-4'>
              <div>
                <p className='text-sm text-gray-500 mb-1'>Số điện thoại</p>
                {isEdit 
                  ? <input className='w-full p-2 border rounded bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none' type="text" value={userData.phone} onChange={e => setUserData(prev => ({ ...prev, phone: e.target.value }))} />
                  : <p className='font-medium text-gray-800'>{userData.phone}</p>
                }
              </div>
              <div>
                <p className='text-sm text-gray-500 mb-1'>Địa chỉ</p>
                {isEdit 
                  ? <input className='w-full p-2 border rounded bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none' type="text" value={userData.address} onChange={e => setUserData(prev => ({ ...prev, address: e.target.value }))} />
                  : <p className='font-medium text-gray-800'>{userData.address}</p>
                }
              </div>
            </div>
          </div>
          <div>
            <h3 className='text-lg font-bold text-gray-700 mb-4 uppercase  tracking-wide border-b pb-2'>Thông tin cơ bản</h3>
            <div className='space-y-4'>
              <div className='grid grid-cols-2 gap-4'>
                <div>
                  <p className='text-sm text-gray-500 mb-1'>Giới tính</p>
                  {isEdit 
                    ? <select className='w-full p-2 border rounded bg-gray-50 outline-none' value={userData.gender} onChange={e => setUserData(prev => ({ ...prev, gender: e.target.value }))}>
                        <option value="Nam">Nam</option>
                        <option value="Nữ">Nữ</option>
                      </select>
                    : <p className='font-medium text-gray-800'>{userData.gender}</p>
                  }
                </div>
                <div>
                  <p className='text-sm text-gray-500 mb-1'>Tuổi</p>
                  {isEdit 
                    ? <input className='w-full p-2 border rounded bg-gray-50 outline-none' type="number" value={userData.age} onChange={e => setUserData(prev => ({ ...prev, age: e.target.value }))} />
                    : <p className='font-medium text-gray-800'>{userData.age}</p>
                  }
                </div>
              </div>
              <div>
                 <p className='text-sm text-gray-500 mb-1'>Kinh nghiệm</p>
                 <p className='font-medium text-gray-800'>{userData.experience} năm</p>
              </div>
            </div>
          </div>
        </div>
        <div className='mt-4'>
           <h3 className=' font-bold text-gray-700 mb-3 uppercase text-sm tracking-wide border-b pb-2'>Giới thiệu bản thân</h3>
           {isEdit
             ? <textarea 
                 className='w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-indigo-500 h-32 outline-none' 
                 value={userData.description} 
                 onChange={e => setUserData(prev => ({ ...prev, description: e.target.value }))} 
               />
             : <p className='text-gray-600 leading-relaxed italic bg-gray-50 p-4 rounded-lg'>
                 {userData.description || "Chưa có mô tả..."}
               </p>
           }
        </div>
        <div className='flex justify-end mt-6'>
          {isEdit 
            ? <div className='flex gap-3'>
                <button 
                  onClick={() => { setIsEdit(false); setUserData(profileData) }}
                  className='px-6 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition'
                >
                  Hủy bỏ
                </button>
                <button 
                  onClick={updateProfile} 
                  className='px-6 py-2.5 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 shadow-md transition'
                >
                  Lưu thay đổi
                </button>
              </div>
            : <button 
                onClick={() => setIsEdit(true)} 
                className='px-8 py-2.5 rounded-lg border-2 border-indigo-600 text-indigo-600 font-bold hover:bg-indigo-50 transition'
              >
                Chỉnh sửa hồ sơ
              </button>
          }
        </div>

      </div>
    </div>
  )
}

export default StaffProfile