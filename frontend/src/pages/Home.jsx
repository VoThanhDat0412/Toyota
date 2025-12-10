import Header from "../components/Header";
import Banner from "../components/Banner"; 
import ReviewSection from "../components/ReviewSection"; // 🟢 Thêm dòng này
import LeadershipMessage from "./LeadershipMessage";
import CarShowcase from "../components/CarShowcase";
import FeaturedCars from "../components/FeaturedCars";
import ServiceSection from "../components/ServiceSection";
import AfterSaleBanner from "../components/AfterSaleBanner";
import HomeConsultants from "../components/HomeConsultants";

const Home = () => {
  // 🟢 Lấy URL backend từ file .env
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  return (
    <div>
      <Header />
      <LeadershipMessage />
      <CarShowcase />
      <FeaturedCars />
      <Banner />
       <AfterSaleBanner />
      <ServiceSection />
      <HomeConsultants />
     

      {/* 🟢 Hiển thị các đánh giá tốt (phần bình luận) */}
      <ReviewSection backendUrl={backendUrl} />
    </div>
  );
};

export default Home;
