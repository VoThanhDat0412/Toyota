import { FaFacebook } from "react-icons/fa";
import { SiZalo } from "react-icons/si";

const SocialIcons = () => {
  return (
    <div className="fixed bottom-5 right-5 flex flex-col gap-4 z-50">
      {/* Facebook */}
      <a
        href="https://www.facebook.com/ToyotaDSG/"
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-12 h-12 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700"
      >
        <span className="absolute w-full h-full rounded-full animate-ping bg-blue-400 opacity-75"></span>
        <FaFacebook size={24} className="relative z-10" />
      </a>

      {/* Zalo */}
      <a
        href="https://zalo.me/0865969443"
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-12 h-12 bg-cyan-500 text-white rounded-full shadow-lg hover:bg-cyan-600"
      >
        <span className="absolute w-full h-full rounded-full animate-ping bg-cyan-300 opacity-75"></span>
        <SiZalo size={24} className="relative z-10" />
      </a>
    </div>
  );
};

export default SocialIcons;
