import { assets } from "../assets/assets";
const LeadershipMessage = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-center gap-10 px-8 py-12 bg-white">
      <div className="w-64 h-64 rounded-lg overflow-hidden shadow-lg">
        <img
          src={assets.ceo} 
          alt="Ông Huỳnh Văn Sang"
          className="w-full h-full object-cover"/>
      </div>
      <div className="max-w-3xl text-gray-700">
        <div className="relative">
          <span className="text-5xl text-black absolute -top-4 -left-6">“</span>
          <p className="italic text-lg leading-relaxed text-justify px-6">
            Với phương châm <span className="font-semibold">“Mỗi khách hàng là một người thân”</span>,
            TESC hướng đến chất lượng hoàn hảo, chăm sóc và tạo dựng niềm tin với khách hàng.
            Chúng tôi luôn tự hào về truyền thống văn hóa của doanh nghiệp và sẽ không ngừng
            nỗ lực hơn nữa để đem đến những chất lượng dịch vụ tốt nhất.
          </p>
          <span className="text-5xl text-black absolute -bottom-4 right-0">”</span>
        </div>
        <div className="mt-8 px-6">
          <p className=" font-semibold">
            Ông <span className="text-black text-xl font-bold">Huỳnh Văn Sang</span>
          </p>
          <p className="text-sm text-gray-500">Tổng Giám Đốc</p>
        </div>
      </div>
    </section>
  );
};
export default LeadershipMessage;
