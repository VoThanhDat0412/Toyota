import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AppContext } from "../../context/AppContext";
import { AdminContext } from "../../context/AdminContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom"; 

const StaffList = () => {

    const { backendUrl } = useContext(AppContext);
    const { aToken } = useContext(AdminContext);
    const navigate = useNavigate();

    const [staffList, setStaffList] = useState([]);

    // Lấy danh sách nhân viên
    const fetchStaff = async () => {
        try {
            const { data } = await axios.get(
                backendUrl + "/api/staff/list",
                { headers: { aToken } }
            );

            if (data.success) {
                setStaffList(data.staff);
            } else {
                toast.error(data.message);
            }
        } catch (err) {
            toast.error(err.message);
        }
    };

    // Xóa nhân viên
    const deleteStaff = async (staffId) => {
        if (!window.confirm("Xác nhận xóa nhân viên này?")) return;

        try {
            const { data } = await axios.delete(
                backendUrl + "/api/staff/delete/" + staffId,
                { headers: { aToken } }
            );

            if (data.success) {
                toast.success("Xóa nhân viên thành công!");
                fetchStaff();
            } else {
                toast.error(data.message);
            }
        } catch (err) {
            toast.error("Lỗi khi xóa nhân viên");
        }
    };

    useEffect(() => {
        fetchStaff();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Hàm chuyển hướng sang trang sửa
    const handleEdit = (staff) => {
        navigate('/add-staff', { state: { staffData: staff } });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
            
            {/* Header */}
            <div className="mb-8">
                <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl px-8 py-6 shadow-lg">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-white">Danh Sách Nhân Viên Kỹ Thuật</h1>
                                <p className="text-red-100 text-sm mt-1">
                                    Tổng số: <span className="font-semibold">{staffList.length}</span> nhân viên
                                </p>
                            </div>
                        </div>
                        
                        <button 
                            onClick={() => navigate('/add-staff')}
                            className="bg-white text-red-600 px-6 py-3 rounded-xl font-semibold hover:bg-red-50 transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            Thêm nhân viên mới
                        </button>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                
                {staffList.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 px-4">
                        <div className="bg-red-50 p-6 rounded-full mb-6">
                            <svg className="w-16 h-16 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-2">Chưa có nhân viên nào</h3>
                        <p className="text-gray-500 mb-6">Hãy thêm nhân viên đầu tiên vào hệ thống</p>
                        <button 
                            onClick={() => navigate('/add-staff')}
                            className="bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-3 rounded-xl font-semibold hover:from-red-700 hover:to-red-800 transition-all duration-300 shadow-lg flex items-center gap-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            Thêm nhân viên
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                        {staffList.map((s, idx) => (
                            <div 
                                key={idx} 
                                className="bg-gradient-to-br from-white to-gray-50 rounded-xl border-2 border-gray-100 hover:border-red-200 hover:shadow-xl transition-all duration-300 overflow-hidden group"
                            >
                                {/* Card Header */}
                                <div className="bg-gradient-to-r from-red-600 to-red-700 px-6 py-4 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                                    <div className="relative flex items-center gap-4">
                                        <img 
                                            src={s.image} 
                                            className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg" 
                                            alt={s.name} 
                                        />
                                        <div className="flex-1">
                                            <h3 className="text-xl font-bold text-white mb-1">{s.name}</h3>
                                            <div className="flex items-center gap-2">
                                                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs rounded-full font-medium">
                                                    {s.specialty}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Card Body */}
                                <div className="p-6 space-y-3">
                                    
                                    {/* Status */}
                                    <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                                        <span className="text-sm text-gray-600 font-medium">Trạng thái:</span>
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold
                                            ${s.status === "Đang rảnh" ? "bg-green-100 text-green-700" : 
                                              s.status === "Đang làm việc" ? "bg-yellow-100 text-yellow-700" : 
                                              "bg-red-100 text-red-700"}`}>
                                            {s.status}
                                        </span>
                                    </div>

                                    {/* Info Grid */}
                                    <div className="space-y-2.5 text-sm">
                                        <div className="flex items-center gap-3">
                                            <div className="bg-red-50 p-2 rounded-lg">
                                                <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                </svg>
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-gray-500 text-xs">Tuổi / Giới tính</p>
                                                <p className="font-semibold text-gray-800">{s.age} tuổi • {s.gender}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="bg-red-50 p-2 rounded-lg">
                                                <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                                </svg>
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-gray-500 text-xs">Số điện thoại</p>
                                                <p className="font-semibold text-gray-800">{s.phone}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="bg-red-50 p-2 rounded-lg">
                                                <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                </svg>
                                            </div>
                                            <div className="flex-1 overflow-hidden">
                                                <p className="text-gray-500 text-xs">Email</p>
                                                <p className="font-semibold text-gray-800 truncate">{s.email}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="bg-red-50 p-2 rounded-lg">
                                                <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                </svg>
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-gray-500 text-xs">Kinh nghiệm</p>
                                                <p className="font-semibold text-gray-800">{s.experience} năm</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="bg-red-50 p-2 rounded-lg">
                                                <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                </svg>
                                            </div>
                                            <div className="flex-1 overflow-hidden">
                                                <p className="text-gray-500 text-xs">Địa chỉ</p>
                                                <p className="font-semibold text-gray-800 truncate">{s.address}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Card Footer */}
                                <div className="px-6 pb-6 flex gap-3">
                                    <button
                                        onClick={() => handleEdit(s)}
                                        className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2.5 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 font-medium shadow-md hover:shadow-lg flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                        </svg>
                                        Sửa
                                    </button>
                                    <button
                                        onClick={() => deleteStaff(s._id)}
                                        className="flex-1 bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2.5 rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-300 font-medium shadow-md hover:shadow-lg flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                        Xóa
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default StaffList;