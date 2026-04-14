import { FaRocket } from "react-icons/fa";

export default function CTA() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-primary-600 to-primary-700">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Sẵn sàng bắt đầu hành trình của bạn?
        </h2>
        <p className="text-xl text-white/90 mb-8">
          Tham gia cùng hàng ngàn học viên đang học tập và phát triển mỗi ngày
        </p>
        <a
          href="https://app.mindenglish.vn"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-white text-primary-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition shadow-lg hover:shadow-xl"
        >
          <FaRocket />
          Đăng ký ngay - Miễn phí
        </a>
      </div>
    </section>
  );
}
