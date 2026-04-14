import { FaRocket, FaGraduationCap } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-br from-primary-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Học Tiếng Anh Hiệu Quả
            <br />
            <span className="text-primary-600">Cùng MindEnglish</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Nền tảng học tiếng Anh online hàng đầu Việt Nam. 
            Phương pháp học hiệu quả, cộng đồng năng động, giúp bạn tiến bộ mỗi ngày.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://app.mindenglish.vn"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-primary-700 transition shadow-lg hover:shadow-xl"
            >
              <FaRocket />
              Bắt đầu ngay
            </a>
            <a
              href="/#features"
              className="inline-flex items-center gap-2 bg-white text-primary-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-50 transition border-2 border-primary-600"
            >
              <FaGraduationCap />
              Tìm hiểu thêm
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl font-bold text-primary-600 mb-2">10,000+</div>
              <div className="text-gray-600">Học viên tích cực</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl font-bold text-primary-600 mb-2">500+</div>
              <div className="text-gray-600">Bài học chất lượng</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl font-bold text-primary-600 mb-2">95%</div>
              <div className="text-gray-600">Học viên hài lòng</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
