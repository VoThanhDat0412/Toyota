import { useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const navigate = useNavigate();
  const { backendUrl } = useContext(AppContext);
  const handleSearch = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim().length === 0) {
      setResults([]);
      return;
    }

    try {
      const res = await axios.get(`${backendUrl}/api/services/search`, {
        params: { query: value },
      });
      if (res.data.success) {
        setResults(res.data.data);
      }
    } catch (error) {
      console.error("❌ Lỗi tìm kiếm:", error);
    }
  };

  // 🟢 Khi người dùng click vào kết quả
  const handleSelect = (name) => {
    setQuery(""); // clear thanh tìm kiếm
    setResults([]);
    // Điều hướng đến trang dịch vụ, truyền query qua URL
    navigate(`/services?search=${encodeURIComponent(name)}`);
  };

  return (
    <div className="relative w-[320px]">
      <input
        type="text"
        placeholder="Tìm kiếm dịch vụ..."
        value={query}
        onChange={handleSearch}
        className="border rounded-full px-4 py-2 w-full outline-none focus:ring-2 focus:ring-blue-400"
      />

      {results.length > 0 && (
        <div className="absolute bg-white shadow-lg rounded-lg mt-2 w-full z-50 max-h-60 overflow-y-auto">
          {results.map((item) => (
            <div
              key={item._id}
              onClick={() => handleSelect(item.name)}
              className="p-2 hover:bg-gray-100 cursor-pointer"
            >
              {item.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
