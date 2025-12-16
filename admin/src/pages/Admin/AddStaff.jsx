import { useContext, useEffect, useState } from 'react'
import { assets } from '../../assets/assets'
import { toast } from 'react-toastify'
import axios from 'axios'
import { AdminContext } from '../../context/AdminContext'
import { AppContext } from '../../context/AppContext'
import { useLocation, useNavigate } from 'react-router-dom' 

const AddStaff = () => {

    const { backendUrl } = useContext(AppContext)
    const { aToken } = useContext(AdminContext)
    const location = useLocation() 
    const navigate = useNavigate()
    const [isEdit, setIsEdit] = useState(false)
    const [docId, setDocId] = useState(null) 

    const [image, setImage] = useState(false)
    const [prevImage, setPrevImage] = useState('') 
    const [name, setName] = useState('')
    const [age, setAge] = useState('')
    const [gender, setGender] = useState('Nam')
    const [phone, setPhone] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [specialty, setSpecialty] = useState('Bảo dưỡng')
    const [experience, setExperience] = useState(0)
    const [address, setAddress] = useState('')
    const [description, setDescription] = useState('')
    useEffect(() => {
        if (location.state && location.state.staffData) {
            const { staffData } = location.state
            setIsEdit(true)
            setDocId(staffData._id)
            setName(staffData.name)
            setAge(staffData.age)
            setGender(staffData.gender)
            setPhone(staffData.phone)
            setEmail(staffData.email)
            setSpecialty(staffData.specialty)
            setExperience(staffData.experience)
            setAddress(staffData.address)
            setDescription(staffData.description)
            setPrevImage(staffData.image) 
        }
    }, [location])

    const onSubmitHandler = async (e) => {
        e.preventDefault()

        try {
            const formData = new FormData()
            if (image) formData.append("image", image)
            
            formData.append("name", name)
            formData.append("age", age)
            formData.append("gender", gender)
            formData.append("phone", phone)
            formData.append("email", email)
            formData.append("password", password)
            formData.append("specialty", specialty)
            formData.append("experience", experience)
            formData.append("address", address)
            formData.append("description", description)

            if (isEdit) {
                formData.append("id", docId) 
                const { data } = await axios.post(
                    backendUrl + "/api/staff/update", 
                    formData,
                    { headers: { aToken } }
                )

                if (data.success) {
                    toast.success("Cập nhật nhân viên thành công!")
                    navigate('/staff-list')
                } else {
                    toast.error(data.message)
                }
            } else {
                if (!image) return toast.error("Chưa chọn ảnh nhân viên!")
                
                const { data } = await axios.post(
                    backendUrl + "/api/staff/add",
                    formData,
                    { headers: { aToken } }
                )
                if (data.success) {
                    toast.success("Thêm nhân viên thành công!")
                    setImage(false)
                    setName("")
                    setAge("")
                    setGender("Nam")
                    setPhone("")
                    setEmail("")
                    setPassword("")
                    setSpecialty("Bảo dưỡng")
                    setExperience(0)
                    setAddress("")
                    setDescription("")
                } else {
                    toast.error(data.message)
                }
            }

        } catch (err) {
            toast.error(err.message)
            console.log(err)
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
            <form onSubmit={onSubmitHandler} className="max-w-6xl mx-auto">
                <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-t-2xl px-8 py-6 shadow-lg">
                    <div className="flex items-center gap-3">
                        <div className="bg-white/20 p-3 rounded-lg backdrop-blur-sm">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                            </svg>
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-white">
                                {isEdit ? "Cập Nhật Nhân Viên" : "Thêm Nhân Viên Kỹ Thuật"}
                            </h1>
                            <p className="text-red-100 text-sm mt-1">
                                {isEdit ? "Chỉnh sửa thông tin nhân viên hiện có" : "Điền thông tin chi tiết của nhân viên mới"}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-b-2xl shadow-xl overflow-hidden">
                    <div className="bg-gradient-to-r from-red-50 to-orange-50 px-8 py-8 border-b-2 border-red-100">
                        <div className="flex flex-col items-center gap-4">
                            <label htmlFor="staff-img" className="group cursor-pointer">
                                <div className="relative">
                                    <img
                                        className="w-32 h-32 bg-white rounded-full object-cover border-4 border-red-500 shadow-lg group-hover:border-red-600 transition-all duration-300 group-hover:scale-105"
                                        src={image ? URL.createObjectURL(image) : (prevImage ? prevImage : assets.upload_area)}
                                        alt=""
                                    />
                                    <div className="absolute bottom-2 right-2 bg-red-600 p-2 rounded-full shadow-lg group-hover:bg-red-700 transition-colors">
                                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </div>
                                </div>
                            </label>
                            <input
                                onChange={(e) => setImage(e.target.files[0])}
                                id="staff-img"
                                type="file"
                                hidden
                                accept="image/*"
                            />
                            <div className="text-center">
                                <p className="text-gray-700 font-medium">
                                    {isEdit ? "Thay đổi ảnh đại diện (Tùy chọn)" : "Tải lên ảnh nhân viên"}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="px-8 py-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <div className="space-y-6">
                                <div className="group">
                                    <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                                        Họ tên <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all"
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Nhập họ tên nhân viên"
                                        required
                                    />
                                </div>
                                <div className="group">
                                    <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                                        Tuổi <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all"
                                        type="number"
                                        value={age}
                                        onChange={(e) => setAge(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="group">
                                    <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                                        Giới tính
                                    </label>
                                    <select
                                        className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all bg-white cursor-pointer"
                                        value={gender}
                                        onChange={(e) => setGender(e.target.value)}
                                    >
                                        <option value="Nam">Nam</option>
                                        <option value="Nữ">Nữ</option>
                                    </select>
                                </div>
                                <div className="group">
                                    <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                                        Số điện thoại
                                    </label>
                                    <input
                                        className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all"
                                        type="text"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                    />
                                </div>
                                <div className="group">
                                    <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                                        Chuyên môn
                                    </label>
                                    <select
                                        className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all bg-white cursor-pointer"
                                        value={specialty}
                                        onChange={(e) => setSpecialty(e.target.value)}
                                    >
                                        <option>Bảo dưỡng</option>
                                        <option>Bảo hành</option>
                                        <option>Kiểm tra</option>
                                    </select>
                                </div>
                            </div>
                            
                            {/* Right Column */}
                            <div className="space-y-6">
                                <div className="group">
                                    <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                                        Email
                                    </label>
                                    <input
                                        className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                                <div className="group">
                                    <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                                        Mật khẩu {isEdit && <span className="text-xs text-gray-500 font-normal">(Bỏ trống nếu không đổi)</span>}
                                    </label>
                                    <input
                                        className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all"
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required={!isEdit} 
                                    />
                                </div>
                                <div className="group">
                                    <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                                        Kinh nghiệm (năm)
                                    </label>
                                    <input
                                        className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all"
                                        type="number"
                                        value={experience}
                                        onChange={(e) => setExperience(e.target.value)}
                                    />
                                </div>
                                <div className="group">
                                    <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                                        Địa chỉ
                                    </label>
                                    <input
                                        className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all"
                                        type="text"
                                        value={address}
                                        onChange={(e) => setAddress(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="mt-8">
                            <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                                Giới thiệu / Mô tả
                            </label>
                            <textarea
                                className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all resize-none"
                                rows={5}
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            ></textarea>
                        </div>
                        
                        {/* Footer Button */}
                        <div className="mt-8 flex justify-end">
                            <button
                                type="submit"
                                className="group bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-3"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isEdit ? "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" : "M12 4v16m8-8H4"} />
                                </svg>
                                {isEdit ? "Lưu Thay Đổi" : "Thêm Nhân Viên"}
                            </button>
                        </div>

                    </div>
                </div>
            </form>
        </div>
    )
}

export default AddStaff