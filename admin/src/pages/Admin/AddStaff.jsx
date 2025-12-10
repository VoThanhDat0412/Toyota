import { useContext, useState } from 'react'
import { assets } from '../../assets/assets'
import { toast } from 'react-toastify'
import axios from 'axios'
import { AdminContext } from '../../context/AdminContext'
import { AppContext } from '../../context/AppContext'

const AddStaff = () => {

    const [image, setImage] = useState(false)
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

    const { backendUrl } = useContext(AppContext)
    const { aToken } = useContext(AdminContext)

    const onSubmitHandler = async (e) => {
        e.preventDefault()

        try {

            if (!image) return toast.error("Chưa chọn ảnh nhân viên!")

            const formData = new FormData()
            formData.append("image", image)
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

            // Debug formData
            formData.forEach((v, k) => console.log(`${k}: ${v}`))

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

        } catch (err) {
            toast.error(err.message)
            console.log(err)
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
            <form onSubmit={onSubmitHandler} className="max-w-6xl mx-auto">

                {/* Header */}
                <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-t-2xl px-8 py-6 shadow-lg">
                    <div className="flex items-center gap-3">
                        <div className="bg-white/20 p-3 rounded-lg backdrop-blur-sm">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                            </svg>
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-white">Thêm Nhân Viên Kỹ Thuật</h1>
                            <p className="text-red-100 text-sm mt-1">Điền thông tin chi tiết của nhân viên mới</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-b-2xl shadow-xl overflow-hidden">
                    
                    {/* Upload Image Section */}
                    <div className="bg-gradient-to-r from-red-50 to-orange-50 px-8 py-8 border-b-2 border-red-100">
                        <div className="flex flex-col items-center gap-4">
                            <label htmlFor="staff-img" className="group cursor-pointer">
                                <div className="relative">
                                    <img
                                        className="w-32 h-32 bg-white rounded-full object-cover border-4 border-red-500 shadow-lg group-hover:border-red-600 transition-all duration-300 group-hover:scale-105"
                                        src={image ? URL.createObjectURL(image) : assets.upload_area}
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
                                <p className="text-gray-700 font-medium">Tải lên ảnh nhân viên</p>
                                <p className="text-gray-500 text-sm mt-1">Click vào ảnh để chọn file (JPG, PNG)</p>
                            </div>
                        </div>
                    </div>

                    {/* Form Content */}
                    <div className="px-8 py-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                            {/* Left Column */}
                            <div className="space-y-6">

                                <div className="group">
                                    <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                                        <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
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
                                        <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        Tuổi <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all"
                                        type="number"
                                        value={age}
                                        onChange={(e) => setAge(e.target.value)}
                                        placeholder="VD: 25"
                                        required
                                    />
                                </div>

                                <div className="group">
                                    <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                                        <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                        </svg>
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
                                        <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                        Số điện thoại
                                    </label>
                                    <input
                                        className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all"
                                        type="text"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        placeholder="VD: 0901234567"
                                    />
                                </div>

                                <div className="group">
                                    <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                                        <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                        </svg>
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
                                        <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                        Email
                                    </label>
                                    <input
                                        className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="example@toyota.com"
                                    />
                                </div>

                                <div className="group">
                                    <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                                        <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                        </svg>
                                        Mật khẩu <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all"
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Nhập mật khẩu"
                                        required
                                    />
                                </div>

                                <div className="group">
                                    <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                                        <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                        Kinh nghiệm (năm)
                                    </label>
                                    <input
                                        className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all"
                                        type="number"
                                        value={experience}
                                        onChange={(e) => setExperience(e.target.value)}
                                        placeholder="VD: 3"
                                    />
                                </div>

                                <div className="group">
                                    <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                                        <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        Địa chỉ
                                    </label>
                                    <input
                                        className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all"
                                        type="text"
                                        value={address}
                                        onChange={(e) => setAddress(e.target.value)}
                                        placeholder="Địa chỉ nhân viên"
                                    />
                                </div>

                            </div>

                        </div>

                        {/* Description */}
                        <div className="mt-8">
                            <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                                <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
                                </svg>
                                Giới thiệu / Mô tả
                            </label>
                            <textarea
                                className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all resize-none"
                                rows={5}
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Mô tả chi tiết về nhân viên, kinh nghiệm làm việc, kỹ năng đặc biệt..."
                            ></textarea>
                        </div>

                        {/* Submit Button */}
                        <div className="mt-8 flex justify-end">
                            <button
                                type="submit"
                                className="group bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-3"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                                Thêm Nhân Viên
                                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>

                    </div>

                </div>

            </form>
        </div>
    )
}

export default AddStaff