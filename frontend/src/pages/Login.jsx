/* eslint-disable no-undef */
import { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [state, setState] = useState("Sign Up");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const { backendUrl, token, setToken, setCurrentUser } = useContext(AppContext);

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      let data;
      if (state === "Sign Up") {
        ({ data } = await axios.post(`${backendUrl}/api/user/register`, {
          name,
          email,
          password,
        }));
      } else {
        ({ data } = await axios.post(`${backendUrl}/api/user/login`, {
          email,
          password,
        }));
      }

      if (data.success) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("currentUser", JSON.stringify(data.user));
        setToken(data.token);
        setCurrentUser(data.user);

        toast.success(
          state === "Sign Up" ? "Tạo tài khoản thành công!" : "Đăng nhập thành công!"
        );
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Lỗi hệ thống, vui lòng thử lại!");
    }
  };

  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser");
    if (token && savedUser) {
      navigate("/");
    }
  }, [token, navigate]);

  return (
    <form onSubmit={onSubmitHandler} className="min-h-[80vh] flex items-center">
      <div className="flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg bg-white">
        <p className="text-2xl font-semibold">
          {state === "Sign Up" ? "Tạo tài khoản" : "Đăng nhập"}
        </p>
        <p>
          Vui lòng {state === "Sign Up" ? "đăng ký" : "đăng nhập"} để đặt lịch hẹn
        </p>

        {state === "Sign Up" && (
          <div className="w-full">
            <p>Họ và tên</p>
            <input
              onChange={(e) => setName(e.target.value)}
              value={name}
              className="border border-[#DADADA] rounded w-full p-2 mt-1"
              type="text"
              required
              placeholder="Nhập họ tên của bạn"
            />
          </div>
        )}

        <div className="w-full">
          <p>Email</p>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            className="border border-[#DADADA] rounded w-full p-2 mt-1"
            type="email"
            required
            placeholder="Nhập địa chỉ email"
          />
        </div>

        <div className="w-full">
          <p>Mật khẩu</p>
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            className="border border-[#DADADA] rounded w-full p-2 mt-1"
            type="password"
            required
            placeholder="Nhập mật khẩu"
          />
        </div>

        <button className="bg-primary text-white w-full py-2 my-2 rounded-md text-base hover:opacity-90 transition-opacity">
          {state === "Sign Up" ? "Tạo tài khoản" : "Đăng nhập"}
        </button>

        {state === "Sign Up" ? (
          <p>
            Bạn đã có tài khoản?{" "}
            <span
              onClick={() => setState("Login")}
              className="text-primary underline cursor-pointer hover:text-black"
            >
              Đăng nhập ngay
            </span>
          </p>
        ) : (
          <p>
            Bạn chưa có tài khoản?{" "}
            <span
              onClick={() => setState("Sign Up")}
              className="text-primary underline cursor-pointer hover:text-black"
            >
              Đăng ký tại đây
            </span>
          </p>
        )}
      </div>
    </form>
  );
};

export default Login;