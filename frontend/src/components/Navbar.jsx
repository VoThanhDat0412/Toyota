import { useContext, useState, useEffect } from "react";
import { assets } from "../assets/assets";
import { NavLink, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import axios from "axios";

const Navbar = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const { token, setToken, userData } = useContext(AppContext);
  const [search, setSearch] = useState("");
  const [services, setServices] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/service/list");
        if (res.data.success) setServices(res.data.services);
      } catch (err) {
        console.error("Lỗi khi tải dịch vụ:", err);
      }
    };
    fetchServices();
  }, []);
  const filtered = services.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );
  const handleSelect = (name) => {
    setSearch("");
    navigate(`/services?query=${encodeURIComponent(name)}`);
  };
  const logout = () => {
    localStorage.removeItem("token");
    setToken(false);
    navigate("/login");
  };

  return (
    <div className="navbar-font  font-bold flex items-center justify-between text-sm py-4 mb-5 border-b border-b-[#ADADAD] px-10 relative">
      {/*  Logo */}
      <img
        onClick={() => navigate("/")}
        className="w-14 cursor-pointer"
        src={assets.logo_toyota}
        alt="logo"
      />

      {/*  Menu trung tâm */}
      <ul className="hidden md:flex items-center gap-10 font-bold mx-auto">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `nav-link py-1 hover:text-black ${isActive ? "active text-red-600" : ""}`
          }
        >
          TRANG CHỦ
        </NavLink>

        <NavLink
          to="/car-list"
          className={({ isActive }) =>
            `nav-link py-1 hover:text-black ${isActive ? "active text-red-600" : ""}`
          }
        >
          SẢN PHẨM 
        </NavLink>


        {/*  Nút DỊCH VỤ có dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className={`py-1 hover:text-black ${
              showDropdown ?  "text-red-600 border-b-2 border-red-600" : ""
            }`}
          >
            DỊCH VỤ
          </button>

          {/*  Dropdown to khi click */}
          {showDropdown && (
            <div
              className="absolute left-0 top-full w-[800px] bg-white shadow-lg border-t border-gray-200 mt-2 p-8 grid grid-cols-3 gap-8 z-50 animate-fadeIn"
              onMouseLeave={() => setShowDropdown(false)}
            >
              <div>
                <NavLink
                  to="/services"
                  className="hover:text-red-600 mb-4 inline-block"
                >
                  Tất cả dịch vụ
                </NavLink>
                <br />
                <NavLink
                  to="/warranty-section"
                  className="hover:text-red-600"
                >
                  Dịch vụ bảo hành
                </NavLink>
              </div>

              <div>
                <p
                  onClick={() => handleSelect("Dịch vụ sửa chữa")}
                  className="cursor-pointer hover:text-red-600 mb-2"
                >
                  Dịch vụ sửa chữa
                </p>
                <p
                  onClick={() => handleSelect("Hướng dẫn sử dụng xe")}
                  className="cursor-pointer hover:text-red-600"
                >
                  Hướng dẫn sử dụng xe
                </p>
              </div>

              <div>
                <p
                  onClick={() => handleSelect("Dịch vụ chăm sóc và làm đẹp xe")}
                  className="cursor-pointer hover:text-red-600"
                >
                  Dịch vụ chăm sóc và làm đẹp xe
                </p>
              </div>
            </div>
          )}
        </div>


        
        <NavLink
          to="/toyota-techpage"
          className={({ isActive }) =>
            `nav-link py-1 hover:text-black ${isActive ? "active text-red-600" : ""}`
          }
        >
          CÔNG NGHỆ
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
           `nav-link py-1 hover:text-black ${isActive ? "active text-red-600" : ""}`
          }
        >
          GIỚI THIỆU
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `nav-link py-1 hover:text-black ${isActive ? "active text-red-600" : ""}`
          }
        >
          LIÊN HỆ
        </NavLink>

      </ul>



      {/* Thanh tìm kiếm (thu nhỏ) */}
      <div className="hidden md:block relative mx-2 w-[220px]">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Tìm dịch vụ..."
          className="w-full px-3 py-1.5 text-sm border rounded-full focus:ring-2 focus:ring-blue-500"
        />
        {search && filtered.length > 0 && (
          <ul className="absolute w-full bg-white border rounded-lg mt-1 shadow-lg max-h-48 overflow-y-auto z-50 text-sm">
            {filtered.map((s) => (
              <li
                key={s._id}
                onClick={() => handleSelect(s.name)}
                className="px-3 py-1.5 hover:bg-blue-100 cursor-pointer"
              >
                {s.name}
              </li>
            ))}
          </ul>
        )}
      </div>


      {/*  User Section */}
      {token && userData ? (
        <div className="flex items-center gap-2 cursor-pointer group relative">
          <img className="w-8 h-8 object-cover rounded-full" src={userData.image} alt="avatar" />
          <img className="w-2.5" src={assets.dropdown_icon} alt="" />
          <div className="absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block">
            <div className="min-w-48 bg-gray-50 rounded flex flex-col gap-4 p-4 shadow-md">
              <p onClick={() => navigate("/my-profile")} className="hover:text-black cursor-pointer">Hồ Sơ</p>
              <p onClick={() => navigate("/booking-history")} className="hover:text-black cursor-pointer">Lịch Sử </p>
              <p onClick={logout} className="hover:text-black cursor-pointer">Đăng Xuất</p>
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => navigate("/login")}
          className="bg-primary text-white px-8 py-3 rounded-full font-light hidden md:block"
        >
          Tạo Tài Khoản
        </button>
      )}
      {/*  Mobile menu icon */}
      <img
        onClick={() => setShowMenu(true)}
        className="w-6 md:hidden cursor-pointer"
        src={assets.menu_icon}
        alt="menu"
      />

      {/*  Menu Mobile */}
      <div
        className={`md:hidden ${showMenu ? "fixed w-full" : "h-0 w-0"
          } right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all`}
      >
        <div className="flex items-center justify-between px-5 py-6">
          <img src={assets.logo} className="w-36" alt="logo" />
          <img
            onClick={() => setShowMenu(false)}
            src={assets.cross_icon}
            className="w-7 cursor-pointer"
            alt="close"
          />
        </div>
        <ul className="flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium">
          <NavLink onClick={() => setShowMenu(false)} to="/">
            <p className="px-4 py-2 rounded-full inline-block">TRANG CHỦ</p>
          </NavLink>
          <NavLink onClick={() => setShowMenu(false)} to="/doctors">
            <p className="px-4 py-2 rounded-full inline-block">SẢN PHẨM </p>
          </NavLink>
          <NavLink onClick={() => setShowMenu(false)} to="/services">
            <p className="px-4 py-2 rounded-full inline-block">DỊCH VỤ</p>
          </NavLink>
          <NavLink onClick={() => setShowMenu(false)} to="/about">
            <p className="px-4 py-2 rounded-full inline-block">GIỚI THIỆU</p>
          </NavLink>
          <NavLink onClick={() => setShowMenu(false)} to="/contact">
            <p className="px-4 py-2 rounded-full inline-block">LIÊN HỆ</p>
          </NavLink>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
